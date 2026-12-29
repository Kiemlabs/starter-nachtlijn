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
const html = async (path, code) => (await request(path, code)).text()
const post = (query, status, from = origin) =>
  request('/nachtpas/', status, {
    method: 'POST',
    headers: { origin: from },
    body: new URLSearchParams(query),
  })
for (const [a, b, status] of [
  ['/line-up?src=test', '/?src=test', 301],
  ['/bereikbaarheid', '/praktisch/', 302],
  ['/nachtpas', '/nachtpas/', 301],
  ['/pas/', '/nachtpas/', 303],
  ['/pas/?aantal=3&start=bla', '/nachtpas/', 303],
]) {
  const r = await request(a, status)
  assert.equal(new URL(r.headers.get('location'), origin).href, origin + b)
}
const index = await html('/')
assert.ok(index.includes('id="programma"'))
assert.match(await html('/onbekend/', 404), /Spoor bijster/)
assert.match(await html('/praktisch/'), /<h2>Je nachtpas<\/h2>/)
const api = '/api/programma/'
const data = await (await request(api)).json()
assert.equal(data.acts.length, 6)
assert.equal(data.acts[2].end, '2027-04-18T00:00')
assert.equal((await request(api, 200, { method: 'HEAD' })).body, null)
await request(api, 405, { method: 'POST', headers: { origin } })
assert.equal((await request('/nachtpas/', 200, { method: 'HEAD' })).body, null)
const urls = new Set()
for (const path of ['/', '/praktisch/', '/nachtpas/', ...data.acts.map((a) => a.url)]) {
  const page = await html(path)
  if (path === '/praktisch/' || path.startsWith('/artiest/')) assert.ok(!page.includes('<script'))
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
  'start=x&aantal=3',
  'start=nela&aantal=05',
  'start=lome&aantal=0',
  'start=fase&aantal=1.5',
  'start=fase&aantal=5',
  'start=silo&aantal=1&aantal=2',
  'start=nela&start=lome&aantal=2',
])
  await post(query, 422)
await post('start=nela&aantal=1', 403, 'https://different.example')
for (const act of data.acts) {
  assert.ok(index.includes('href="' + act.url + '"'))
  assert.ok((await html(act.url)).includes('<h1>' + act.name + '</h1>'))
  for (let n = 1; n <= 4; n++) {
    const query = new URLSearchParams({ start: act.slug, aantal: n })
    const res = await post(query, 303)
    const goto = new URL(res.headers.get('location'), origin)
    assert.equal(goto.href, origin + '/pas/?' + query)
    const pass = await html(goto)
    assert.ok(pass.includes('<h2>' + act.name + '</h2>'))
    assert.ok(pass.includes(n + (n === 1 ? ' persoon' : ' personen') + '</strong>'))
    assert.ok(pass.includes('content="noindex"'))
  }
}
console.log(
  'OK · 24 passes · 9 invalid forms · foreign origin rejected · 6 acts · redirects/404 · API · ' +
    urls.size +
    ' distinct linked paths',
)
