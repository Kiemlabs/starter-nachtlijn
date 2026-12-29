import { acts } from '../../festival'
export function GET() {
  return Response.json({
    date: '2027-04-17',
    timezone: 'Europe/Brussels',
    acts: acts.map(({ slug, name, room, time, end, url }, i) => ({
      slug,
      name,
      room,
      start: (i < 3 ? '2027-04-17' : '2027-04-18') + 'T' + time,
      end: (i < 2 ? '2027-04-17' : '2027-04-18') + 'T' + end,
      url,
    })),
  })
}
