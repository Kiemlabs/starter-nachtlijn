import type { RequestContext } from 'kiem/types'
import { acts, meta, readPass } from '../festival'
export function load() {
  return {
    acts,
    meta: meta(
      '/nachtpas/',
      'Maak je nachtpas',
      'Begin bij de act die je wil zien en maak een afdrukbare nachtpas voor één tot vier personen. Geen registratie of betaling nodig.',
    ),
  }
}
export async function POST({ request }: RequestContext) {
  const data = await request.formData().catch(() => null)
  const pass = data && readPass(data)
  if (!pass)
    return new Response(
      '<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Controleer je nachtpas</title><link rel="stylesheet" href="/style.css"><main class="wrap title"><h1>Even checken</h1><p>Kies één act en één tot vier personen.</p><a class="cta green" href="/nachtpas/">Opnieuw kiezen</a></main></html>',
      { status: 422, headers: { 'content-type': 'text/html;charset=utf-8' } },
    )
  const query = new URLSearchParams({ start: pass.act.slug, aantal: pass.count })
  return new Response(null, { status: 303, headers: { location: '/pas/?' + query } })
}
