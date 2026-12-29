import assert from 'node:assert/strict'
import { join, resolve } from 'node:path'
const out = resolve('dist')
const origin = 'https://nachtlijn.example'
const { createApp, handler } = await import('../dist/server/entry.mjs')
const app = createApp(join(out, 'client'), handler)
async function request(path, status = 200, options = {}) {
  const res = await app(new Request(new URL(path, origin), options))
  assert.equal(
    res.status,
    status,
    `${options.method || 'GET'} ${path} expected ${status}, got ${res.status} ${res.headers.get('location') || ''}`,
  )
  return res
}
const html = async (path, code) => {
  const page = await (await request(path, code)).text()
  assert.match(page, /<html lang="en">/)
  return page
}
const post = (query, status, from = origin) =>
  request('/night-pass/', status, {
    method: 'POST',
    headers: { origin: from },
    body: new URLSearchParams(query),
  })
for (const [a, b, status] of [
  ['/line-up?src=test', '/?src=test', 301],
  ['/directions', '/info/', 302],
  ['/night-pass', '/night-pass/', 301],
  ['/pass/', '/night-pass/', 303],
  ['/pass/?count=3&start=bla', '/night-pass/', 303],
]) {
  const r = await request(a, status)
  assert.equal(new URL(r.headers.get('location'), origin).href, origin + b)
}
const index = await html('/')
assert.ok(index.includes('id="schedule"'))
assert.match(await html('/missing/', 404), /Off the map/)
assert.match(await html('/info/'), /<h2>Your night pass<\/h2>/)
const api = '/api/schedule/'
const data = await (await request(api)).json()
assert.equal(data.acts.length, 6)
assert.deepEqual([...new Set(data.acts.map((act) => act.room))], ['Hall', 'Dock'])
assert.equal(data.acts[2].end, '2027-04-18T00:00')
assert.equal((await request(api, 200, { method: 'HEAD' })).body, null)
await request(api, 405, { method: 'POST', headers: { origin } })
assert.equal((await request('/night-pass/', 200, { method: 'HEAD' })).body, null)
const urls = new Set()
for (const path of ['/', '/info/', '/night-pass/', ...data.acts.map((a) => a.url)]) {
  const page = await html(path)
  if (path === '/info/' || path.startsWith('/artist/')) assert.ok(!page.includes('<script'))
  for (const [, value] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const u = new URL(value, origin + path)
    assert.equal(u.origin, origin)
    if (u.hash) assert.ok((await html(u.pathname)).includes('id="' + u.hash.slice(1) + '"'), value)
    urls.add(u.pathname)
  }
}
for (const path of urls) await request(path)
for (const query of [
  '',
  'start=silo',
  'start=x&count=3',
  'start=nela&count=05',
  'start=lome&count=0',
  'start=fase&count=1.5',
  'start=fase&count=5',
  'start=silo&count=1&count=2',
  'start=nela&start=lome&count=2',
])
  assert.match(await (await post(query, 422)).text(), /Choose one act and a group size of 1 to 4 people\./)
await post('start=nela&count=1', 403, 'https://different.example')
for (const act of data.acts) {
  assert.ok(index.includes('href="' + act.url + '"'))
  assert.ok((await html(act.url)).includes('<h1>' + act.name + '</h1>'))
  for (let n = 1; n <= 4; n++) {
    const query = new URLSearchParams({ start: act.slug, count: n })
    const res = await post(query, 303)
    const goto = new URL(res.headers.get('location'), origin)
    assert.equal(goto.href, origin + '/pass/?' + query)
    const pass = await html(goto)
    assert.ok(pass.includes('<h2>' + act.name + '</h2>'))
    assert.ok(pass.includes(n + (n === 1 ? ' person' : ' people') + '</strong>'))
    assert.ok(pass.includes('content="noindex"'))
  }
}
console.log(
  'OK · 24 passes · 9 invalid forms · foreign origin rejected · 6 acts · redirects/404 · API · ' +
    urls.size +
    ' distinct linked paths',
)
