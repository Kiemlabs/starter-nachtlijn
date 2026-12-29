import raw from '../content/info.md?raw'
import { meta } from '../festival'
import type { LoadContext } from 'kiem/types'
export function load({ markdown }: LoadContext) {
  if (!markdown) throw Error('Enable Markdown in kiem.config.json')
  return {
    body: markdown(raw),
    meta: meta(
      '/info/',
      'Festival info',
      'Find your way from Gent-Dampoort station to the Oude Dokken. Check opening times, step-free access and how to get a night pass.',
    ),
  }
}
