import { meta, readPass } from '../festival'
import type { RequestContext } from 'kiem/types'
export const render = 'request'
export function load({ request }: RequestContext) {
  const pass = readPass(new URL(request.url).searchParams)
  if (!pass) return new Response(null, { status: 303, headers: { location: '/nachtpas/' } })
  return {
    ...pass,
    meta: meta(
      '/pas/',
      'Je persoonlijke nachtpas',
      'Je eerste act en het aantal personen op je afdrukbare nachtpas.',
      pass.act.art,
      true,
    ),
  }
}
