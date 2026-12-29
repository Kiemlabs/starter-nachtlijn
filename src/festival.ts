const sets = [
  [
    'nela',
    'Nela',
    '21:00',
    '22:00',
    'Hal',
    'Ambient · live',
    'Onder de eerste lage tonen hoor je het water tegen de kade. Nela nam die klanken hier op en weeft er met een bandrecorder en twee synthesizers een openingsset van.',
  ],
  [
    'koraal',
    'Koraal',
    '22:00',
    '23:00',
    'Dok',
    'Leftfield house',
    'Een baslijn uit een oude drummachine, stemmen van een rommelmarktplaat en veel ruimte tussen de kicks. Het Gentse duo zet de kleine zaal in beweging.',
  ],
  [
    'vesper',
    'Vesper FM',
    '23:00',
    '00:00',
    'Hal',
    'Electro · live',
    'Vesper FM speelt met een tafel vol kabels en een kleine radio. Flarden van lokale zenders verdwijnen en duiken weer op in een set vol gebroken ritmes.',
  ],
  [
    'lome',
    'Lome',
    '00:00',
    '01:00',
    'Dok',
    'Breakbeat',
    'Lome heeft een voorliefde voor de B-kant. Verwacht een uur zeldzame breaks, diepe bassen en af en toe een compleet onverwachte pianoriff.',
  ],
  [
    'fase',
    'Fase Vier',
    '01:00',
    '02:00',
    'Hal',
    'Dub techno · live',
    'Vier sporen lopen op hun eigen tempo uit elkaar. Telkens wanneer ze elkaar terugvinden, zet Fase Vier de galm van de grote hal mee aan het werk.',
  ],
  [
    'silo',
    'Silo Nova',
    '02:00',
    '03:00',
    'Dok',
    'Progressive house',
    'Silo Nova sluit af met lange overgangen en een handvol eigen edits. De laatste plaat is elk jaar dezelfde. Welke dat is, hoor je om vijf voor drie.',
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
  url: `/artiest/${slug}/`,
  label: `${time} · ${name}`,
  save: `${name} bewaren`,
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
    title: title + ' — Nachtlijn Gent',
    description,
    canonical: base + path,
    image: base + art,
    privatePage,
  }
}
export function readPass(params: URLSearchParams | FormData) {
  const [start, ...extraStarts] = params.getAll('start')
  const [count, ...extraCounts] = params.getAll('aantal')
  const act = acts.find((a) => a.slug === start)
  if (
    extraStarts.length ||
    extraCounts.length ||
    !act ||
    typeof count !== 'string' ||
    !/^[1-4]$/.test(count)
  )
    return null
  return { act, count, people: count === '1' ? 'persoon' : 'personen' }
}
