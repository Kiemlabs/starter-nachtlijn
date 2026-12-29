import { acts, meta } from '../../festival'
import type { LoadContext } from 'kiem/types'
export function paths() {
  return acts.map(({ slug }) => ({ slug }))
}
export function load({ params }: LoadContext) {
  const i = acts.findIndex((act) => act.slug === params.slug)
  if (i < 0) throw Error('Onbekende act')
  const act = acts[i]
  return {
    act,
    next: acts[(i + 1) % acts.length],
    meta: meta(act.url, act.name + ' · ' + act.time, act.bio, act.art),
  }
}
