const find = (selector) => document.querySelector(selector)
const rows = [...document.querySelectorAll('.set')]
const buttons = [...document.querySelectorAll('[data-filter]')]
const events = new AbortController()
const key = 'nachtlijn:2027:sets'
const saved = new Set()
let filter = 'all'
function restore() {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    if (!Array.isArray(list)) return
    saved.clear()
    rows.forEach(({ dataset: { slug } }) => {
      if (list.includes(slug)) saved.add(slug)
    })
  } catch {
    find('#storage').hidden = false
  }
}
function draw(message = '') {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(filter === b.dataset.filter)))
  let total = 0
  for (const row of rows) {
    const active = saved.has(row.dataset.slug)
    const b = row.querySelector('button')
    b.hidden = false
    b.setAttribute('aria-pressed', String(active))
    row.hidden = !(filter === 'all' || filter === row.dataset.room || (filter === 'saved' && active))
    if (!row.hidden) total++
  }
  find('#amount').textContent = saved.size
  find('#empty').hidden = total > 0
  find('#status').textContent = message || (total === 1 ? '1 set' : total + ' sets') + ' shown.'
}
for (const button of buttons)
  button.addEventListener('click', () => {
    filter = button.dataset.filter
    draw()
  })
for (const row of rows)
  row.querySelector('button').addEventListener('click', () => {
    const { slug } = row.dataset
    const wasSaved = saved.delete(slug)
    if (!wasSaved) saved.add(slug)
    try {
      localStorage.setItem(key, JSON.stringify([...saved]))
    } catch {
      find('#storage').hidden = false
    }
    draw(row.querySelector('strong').textContent + (wasSaved ? ' removed from My night.' : ' saved to My night.'))
    if (row.hidden) (find('.set:not([hidden]) button') || find('#reset')).focus()
  })
find('#reset').addEventListener('click', () => {
  buttons[0].click()
  buttons[0].focus()
})
find('.filters').hidden = false
restore()
draw()
window.addEventListener(
  'pageshow',
  () => {
    restore()
    draw()
  },
  { signal: events.signal },
)
window.addEventListener(
  'storage',
  (e) => {
    if (e.key === key || e.key === null) {
      restore()
      draw()
    }
  },
  { signal: events.signal },
)
