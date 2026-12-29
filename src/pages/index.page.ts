import { acts, meta } from '../festival'
export function load() {
  return {
    acts,
    meta: meta(
      '/',
      'Electronic music festival · 17 April 2027',
      'Catch six electronic acts across two rooms on the Ghent waterfront. Save your favourite sets and create a night pass for Saturday 17 April.',
    ),
  }
}
