import raw from '../content/info.md?raw'
import { meta } from '../festival'
import type { LoadContext } from 'kiem/types'
export function load({ markdown }: LoadContext) {
  if (!markdown) throw Error('Schakel Markdown in')
  return {
    body: markdown(raw),
    meta: meta(
      '/praktisch/',
      'Praktisch',
      'Van Gent-Dampoort naar de Oude Dokken. Lees waar je de zalen vindt, wanneer de deuren openen en hoe je je nachtpas maakt.',
    ),
  }
}
