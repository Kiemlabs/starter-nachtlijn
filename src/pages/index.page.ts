import { acts, meta } from '../festival'
export function load() {
  return {
    acts,
    meta: meta(
      '/',
      'Elektronisch muziekfestival · 17 april 2027',
      'Ontdek zes elektronische acts in twee zalen aan het water in Gent. Bewaar je favorieten en maak je eigen nachtpas voor zaterdag 17 april.',
    ),
  }
}
