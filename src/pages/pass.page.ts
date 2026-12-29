import { meta, readPass } from '../festival'
import type { RequestContext } from 'kiem/types'
export const render = 'request'
export function load({ request }: RequestContext) {
  const pass = readPass(new URL(request.url).searchParams)
  if (!pass) return new Response(null, { status: 303, headers: { location: '/night-pass/' } })
  return {
    ...pass,
    meta: meta(
      '/pass/',
      'Your night pass',
      'Your printable night pass shows your first set and the size of your group.',
      pass.act.art,
      true,
    ),
  }
}
