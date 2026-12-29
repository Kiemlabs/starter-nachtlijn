const sets = [
  [
    'nela',
    'Nela',
    '21:00',
    '22:00',
    'Hall',
    'Ambient · live',
    'Listen beneath the first bass notes for water lapping against the quay. Nela recorded it right here and builds the opening set around those sounds with a tape recorder and two synths.',
  ],
  [
    'koraal',
    'Koraal',
    '22:00',
    '23:00',
    'Dock',
    'Leftfield house',
    'A bassline from an old drum machine, voices from a flea market record and plenty of space between the kicks. This Ghent duo gets the smaller room moving.',
  ],
  [
    'vesper',
    'Vesper FM',
    '23:00',
    '00:00',
    'Hall',
    'Electro · live',
    'Vesper FM plays with a table full of cables and a pocket radio. Snatches of local broadcasts fade in and out between broken beats.',
  ],
  [
    'lome',
    'Lome',
    '00:00',
    '01:00',
    'Dock',
    'Breakbeat',
    'Lome has a soft spot for B-sides. Expect an hour of rare breaks, deep bass and the occasional piano riff that comes out of nowhere.',
  ],
  [
    'fase',
    'Fase Vier',
    '01:00',
    '02:00',
    'Hall',
    'Dub techno · live',
    'Four tracks drift apart, each at its own pace. Every time they fall back into sync, Fase Vier lets the sound ring out through the Hall.',
  ],
  [
    'silo',
    'Silo Nova',
    '02:00',
    '03:00',
    'Dock',
    'Progressive house',
    'Silo Nova closes the night with long blends and a handful of original edits. The last record is the same every year. Stick around until 02:55 to find out what it is.',
  ],
]
export const acts = sets.map(([slug, name, time, end, room, genre, bio], i) => ({
  slug,
  name,
  time,
  end,
  room,
  genre,
  bio,
  art: `/img/wave-${i + 1}.svg`,
  url: `/artist/${slug}/`,
  label: `${time} · ${name}`,
  save: `Save ${name}`,
}))
export function meta(
  path: string,
  title: string,
  description: string,
  art = '/img/wave-0.svg',
  privatePage = false,
) {
  const base = 'https://nachtlijn.example'
  return {
    title: title + ' — Nachtlijn Ghent',
    description,
    canonical: base + path,
    image: base + art,
    privatePage,
  }
}
export function readPass(params: URLSearchParams | FormData) {
  const [start, ...extraStarts] = params.getAll('start')
  const [count, ...extraCounts] = params.getAll('count')
  const act = acts.find((a) => a.slug === start)
  if (
    extraStarts.length ||
    extraCounts.length ||
    !act ||
    typeof count !== 'string' ||
    !/^[1-4]$/.test(count)
  )
    return null
  return { act, count, people: count === '1' ? 'person' : 'people' }
}
