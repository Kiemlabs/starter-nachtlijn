// Orthographic projection of a variable-radius tube. Each ring is a cross section.
import { mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('public/img', { recursive: true })
const { cos, sin, hypot, PI } = Math
const tau = PI * 2
const fmt = (n) => n.toFixed(2)
const palette = ['#c1ff52', '#bdacff', '#ff825e', '#63eadd', '#ffaccf', '#fdcd53', '#b6fa73']
for (let i = 0; i < palette.length; i++) {
  const [p, q, tilt, twist, rot, w, n] = [
    [2, 3, 0.37, 0.45, 0.39, 0.75, 335],
    [1, 3, 0.61, 0.44, 0.28, 0.85, 160],
    [2, 5, 0.9, 0.16, 0.54, 0.48, 260],
    [1, 2, 0.75, 0.9, -0.3, 1.05, 184],
    [3, 4, 0.21, 0.56, 0.05, 0.49, 300],
    [1, 4, 1.08, -0.25, 0.25, 0.6, 182],
    [2, 3, -0.48, 0.65, 1.24, 0.75, 210],
  ][i]
  const turn = (a, b, t) => [a * cos(t) - b * sin(t), a * sin(t) + b * cos(t)]
  function pos(t) {
    const R = 2 + 0.95 * cos(q * t)
    let [x, y, z] = [R * cos(p * t), R * sin(p * t), 1.37 * sin(q * t)]
    ;[y, z] = turn(y, z, tilt)
    ;[x, z] = turn(x, z, twist)
    ;[x, y] = turn(x, y, rot)
    return [x, y, z]
  }
  const rings = Array.from({ length: n }, (_, k) => {
    const t = (tau * k) / n,
      [x, y, z] = pos(t)
    const [a, b, c] = pos(t + 0.0001).map((v, j) => v - pos(t - 0.0001)[j])
    const r = w * (1 + 0.26 * sin(t * 3 + 0.4) + 0.09 * cos(t * 5))
    const [rx, ry] = [r, (r * Math.abs(c)) / hypot(a, b, c)]
    const angle = Math.atan2(a, -b)
    const dx = hypot(rx * cos(angle), ry * sin(angle)),
      dy = hypot(rx * sin(angle), ry * cos(angle))
    return { x, y, z, rx, ry, angle, dx, dy }
  }).sort((a, b) => a.z - b.z)
  const min = (axis) => Math.min(...rings.map((r) => r[axis] - r['d' + axis]))
  const max = (axis) => Math.max(...rings.map((r) => r[axis] + r['d' + axis]))
  const scale = Math.min(790 / (max('x') - min('x')), 670 / (max('y') - min('y')))
  const coord = (axis, r, origin) => fmt(origin + scale * (r[axis] - (min(axis) + max(axis)) / 2))
  const paths = rings.map((r) => {
    const f = 0.35 + 0.65 * ((r.z - rings[0].z) / (rings.at(-1).z - rings[0].z)) ** 0.8
    return `<ellipse rx="${fmt(scale * r.rx)}" ry="${fmt(scale * r.ry)}" transform="translate(${coord('x', r, 420)} ${coord('y', r, 360)}) rotate(${fmt((r.angle * 360) / tau)})" stroke-opacity="${fmt(f)}"/>`
  })
  writeFileSync(
    `public/img/wave-${i}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 720" fill="#10110f" stroke="${palette[i]}" stroke-width="1.65" fill-opacity=".72">${paths.join('')}</svg>`,
  )
}
writeFileSync(
  'public/img/star.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="#c1ff52">${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 18} 40 40)" d="M37 0h6v80h-6z"/>`).join('')}</svg>`,
)
