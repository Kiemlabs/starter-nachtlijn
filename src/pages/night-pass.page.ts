import type { RequestContext } from 'kiem/types'
import { acts, meta, readPass } from '../festival'
export function load() {
  return {
    acts,
    meta: meta(
      '/night-pass/',
      'Create your night pass',
      'Choose your first set and create a printable night pass for one to four people. It’s free and you don’t need an account.',
    ),
  }
}
export async function POST({ request }: RequestContext) {
  const data = await request.formData().catch(() => null)
  const pass = data && readPass(data)
  if (!pass)
    return new Response(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Check your night pass</title><link rel="stylesheet" href="/style.css"><main class="wrap title"><h1>Check your details</h1><p>Choose one act and a group size of 1 to 4 people.</p><a class="cta green" href="/night-pass/">Try again</a></main></html>',
      { status: 422, headers: { 'content-type': 'text/html;charset=utf-8' } },
    )
  const query = new URLSearchParams({ start: pass.act.slug, count: pass.count })
  return new Response(null, { status: 303, headers: { location: '/pass/?' + query } })
}
