# Nachtlijn

A [Kiem](https://kiem.build/) starter for a fictional electronic music festival in Ghent. The site is in Dutch. Visitors can filter six sets by venue, save a shortlist in their browser and print a demo pass for up to four people. The schedule remains readable without JavaScript. The form needs no account or payment, and the server stores no reservations.

![Nachtlijn festival schedule with a lime line illustration on black](preview.webp)

## Run locally

Use Node.js 22.18 or newer and npm. The project pins `@kiemlabs/kiem@0.0.1-alpha.8` under the npm alias `kiem`. This version includes Markdown, experimental Motion and the Node adapter.

```sh
git clone https://github.com/Kiemlabs/starter-nachtlijn.git
cd starter-nachtlijn
npm ci
npm run dev
```

Open the URL printed by Kiem. Under **Programma**, select **Dok**, save a set with the bookmark button and choose **Mijn nacht**. Open **Nachtpas**, pick an artist and a group size, then submit. Use your browser's print menu to save the resulting pass as a PDF.

## Explore the routes

| Route | What to look for |
| --- | --- |
| `/` | The schedule uses a shared row component, a venue filter and local bookmarks. |
| `/artiest/nela/` | `paths()` generates six artist pages at build time with no browser JavaScript. |
| `/praktisch/` | A static page renders Markdown from `src/content/info.md`. |
| `/nachtpas/` | A static form supports a native POST action. Invalid input returns 422. |
| `/pas/?start=nela&aantal=2` | A valid submission redirects here with 303. Node renders the printable pass on request. |
| `/api/programma/` | GET returns the schedule as JSON in Brussels local time, including sets after midnight. |
| `/line-up` and `/bereikbaarheid` | A permanent redirect to the homepage and a temporary redirect to practical information. |

## Check the build

```sh
npm run check -- --links --seo --deny-warnings
npm run build
npm run preview
```

For the full Node server, run `node scripts/start.mjs` after building. Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/) so the browser and the server agree on the form origin. The local launcher also accepts a `PORT` environment variable.

Run `npm test` to rebuild and exercise the Node handler. The tests cover all 24 pass combinations, invalid submissions, a cross-origin POST, links, redirects, the API and the custom 404 page.

## Import through the CLI

The clone instructions above use the checked-in lockfile. With a version of `create-kiem` that supports GitHub starters, you can also use `--template Kiemlabs/starter-nachtlijn`. The CLI generates a fresh manifest and skips the lockfile. Review the source, then run `npm install` and `npm run dev`. Use `npm run build && node tests/journeys.mjs` to run the included tests without the repository’s custom npm scripts.

## Make it yours

- Change the lineup in `src/festival.ts`. If you change dates or move a set across midnight, update `src/pages/api/programma.ts` and the expectations in `tests/journeys.mjs`.
- Edit `src/layouts/Shell.kiem` and `public/style.css` for the shared layout. The SVG artwork is included. To redraw it, edit the palette or curves in `scripts/art.mjs` and run `node scripts/art.mjs`.
- Replace `https://nachtlijn.example` in `kiem.config.json` and `src/festival.ts` before publishing. The API, form action, printable pass and redirects require the Node server. Run `node dist/server.mjs` with the full `dist/` directory and set `KIEM_ORIGIN` to your public origin.

## Upgrade after alpha.9 is published

Run these commands in the cloned repository once the matching Kiem, Node and Markdown packages are public. Keep Motion enabled in `kiem.config.json`. It ships with the framework.

```sh
npm install --save-dev --save-exact kiem@npm:@kiemlabs/kiem@0.0.1-alpha.9
npm run kiem -- add markdown node --dry-run
npm run kiem -- add markdown node
npm run check -- --links
npm test
```

## License

The starter code and artwork use the [MIT license](LICENSE). The bundled Plus Jakarta Sans font uses the [SIL Open Font License 1.1](public/fonts/LICENSE.txt).
