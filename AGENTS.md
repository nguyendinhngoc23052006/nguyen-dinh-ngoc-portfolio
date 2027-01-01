# Portfolio

@HOW-TO-WORK.md

Nguyen Dinh Ngoc's site and CV, in English and Vietnamese: https://nguyendinhngoc.dev. Fixed pages built by Astro and
served by Cloudflare. No server code, database, form or account. Open `GOALS.md` before choosing work and
`DECISIONS.md` before changing something already decided.

## Where things are
- `src/products/`: one file per product with everything said about it and the screens shown. `index.ts` puts them in order.
- `src/home/`: the home page, a file per section; `words.ts` holds its words. `stone.ts` is the particles behind it: they take
  the shape (`shapes.ts`) and colors (`styles/worlds.css`) of the section on screen, glow through a bloom pass, and assemble
  from dust when the page opens. Every section with `data-name` shows in the chapter readout at the bottom right.
- `src/work/`: what a product's own page adds. `src/cv/`: the CV and its words. `src/components/`: what the home page and a
  product's page both show. `src/pages/` only gives each page its address.
- `src/words.test.ts` checks every word: both languages, a source for every figure, nothing private.
- `public/`: images, clips and models (`docs/media.md` says how each was made), `_headers` (security rules),
  `_redirects` (old addresses still in links sent to employers), `health`.
- `scripts/generate-cv-pdf.mjs` prints both CVs to PDF in every build, and fails if one is over two pages.

A new product is a file in `src/products/` listed in its `index.ts`. One with its own place on the home page also needs a
palette in `worlds.css`, a shape in `shapes.ts` and a `<Scene>` in `home/OwnProducts.astro`.

## Release path: straight to live
`main` is live. The agent does all of it; the owner approves going live.
- PR: `CI` runs lint, types, unit and browser tests, then puts that same build at its own address and links it on the PR.
- Merge: `Deploy Production` builds, uploads, opens the pages at the new version's address, then switches everyone over.
  The branch rule only lets in what was tested on top of the latest `main`, so nothing is tested twice.
- Undo: run `Rollback`, then revert the PR.
- Nothing comes after the preview, so open it as a visitor would, on a phone and a desktop, before asking for approval.
- `npm run check` runs everything here. Small updates merge and deploy themselves; big ones wait for you.
- `Uptime` opens the live site once a day; GitHub emails the owner when it fails.

## Standards
- Only figures with a real source. Backtests are called backtests; trading screens use demo data, never a real account.
- Both languages say the same thing. A CV is two pages at most.
- The words come first: the particles load after them, and the page works with no WebGL and with motion reduced.

## Traps
- `_headers` allows scripts from this site only, so an inlined script is silently refused. `assetsInlineLimit: 0` keeps
  them in files, and the browser tests run on the built site behind the real headers.
- A gallery inside a closed popover has no size yet: measure when it is shown.
- The branch rule names the jobs `lint`, `typecheck`, `tests`, `e2e` and `deploy-preview`. Rename one and nothing merges.
