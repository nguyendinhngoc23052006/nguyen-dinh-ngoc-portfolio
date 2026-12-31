# Portfolio

@guide.md

Nguyen Dinh Ngoc's site and CV, in English and Vietnamese: https://nguyendinhngoc.dev. Fixed pages built by Astro and
served by Cloudflare. No server code, database, form or account. Open `GOALS.md` before choosing work and
`DECISIONS.md` before changing something already decided. Guide version: `f51e6b25379967f6113231b162ac9958cc1bf17b`.

## Where things are
- `src/data/`: every word and figure. `flagships.ts` and `projects.ts` (products), `case-studies.ts` (their pages),
  `slides.ts` (galleries), `cv.ts`, `home.ts`, `how-i-work.ts`. Pages only draw it; its tests check both languages.
- `src/pages/`: `/` and `/vi`, `/cv`, `/work/<product>`. `src/components/`: what they are made of.
- `src/scripts/stone.ts`: the particles behind the home page. They take the shape (`shapes.ts`) and colors
  (`styles/worlds.css`) of the section on screen.
- `public/`: images, clips and models (`docs/media.md` says how each was made), `_headers` (security rules),
  `_redirects` (old addresses still in links sent to employers), `health`.
- `scripts/generate-cv-pdf.mjs` prints both CVs to PDF in every build, and fails if one is over two pages.

A new product is an entry in `flagships.ts`, a palette in `worlds.css`, a shape in `shapes.ts` and a `<Scene>` in
`HomePage.astro`.

## Release path: straight to live
`main` is live. The agent does all of it; the owner gives a yes to go live.
- PR: `CI` runs lint, types, unit and browser tests, then puts that same build at its own address and links it on the PR.
- Merge: `Deploy Production` builds, uploads, opens the pages at the new version's address, then switches everyone over.
  The branch rule only lets in what was tested on top of the latest `main`, so nothing is tested twice.
- Undo: run `Rollback`, then revert the PR.
- Nothing comes after the preview, so open it as a visitor would, on a phone and a desktop, before asking for the yes.
- `npm run check` runs everything here. Small updates merge and deploy themselves; big ones wait for you.
- `Uptime` opens the live site every 30 minutes and emails the owner when it fails.

## Standards
- Only figures with a real source. Backtests are called backtests; trading screens use demo data, never a real account.
- Both languages say the same thing. A CV is two pages at most.
- The words come first: the particles load after them, and the page works with no WebGL and with motion reduced.

## Traps
- `_headers` allows scripts from this site only, so an inlined script is silently refused. `assetsInlineLimit: 0` keeps
  them in files, and the browser tests run on the built site behind the real headers.
- A gallery inside a closed popover has no size yet: measure when it is shown.
- The branch rule names the jobs `lint`, `typecheck`, `tests`, `e2e` and `deploy-preview`. Rename one and nothing merges.
