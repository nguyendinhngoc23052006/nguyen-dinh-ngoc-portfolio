# Decisions
What was chosen and why. Replace a line when the decision changes.

- **No server (2026-12-31).** Every page was already fixed, yet the site ran a server adapter, a session store and a rate limiter. The adapter broke every Astro update for months. Now Cloudflare only serves files.
- **No staging.** One person, no data, and undo takes a minute.
- **No contact form.** Phone and email links; nothing to store, nothing to spam.
- **No CodeQL.** It reads code for ways outside input can do harm, and this site takes none.
- **No automatic branch clean-up.** The nightly job deleted any branch untouched for a week, unfinished work included. Merged branches are deleted when they merge.
- **Figures about private products live in `src/products/metrics.json` (measured 2026-11-23).** The script that read them out of those projects' roadmaps broke whenever a sentence there changed.
- **three.js is the only code a visitor downloads beyond the page's own.** The particles and the 3D visor need it, and it loads after the words.
- **Every world is night (2027-01-01).** Glowing grains only read on a dark ground; the flat full-colour sections looked like a slide template. Each product keeps its colour as light (`--hot`, `--grain`) on a near-black tinted with it.
- **Grains add light and bloom (2027-01-01).** Opaque dots looked like sprinkles. Additive blending, a soft core, lens blur by depth and a bloom pass make them read as light. A slow machine drops sharpness, then grains, then the bloom (`stone.ts`).
- **The stone is the only effect (2027-01-02).** Code-font labels, live dots, glowing pill buttons, frosted cards, gradient text, a stat strip, a chapter counter, a film-grain overlay and words that rise out of a blur made the site read as a template. They are gone; buttons, cards and screenshots are plain, and the words say specific things in the owner's voice.
- **The phone's opening stone has its own room (2027-01-02).** Larger system text closed the gap between the name and the words, and the stone burned into one white spot. `.hero-say` reserves the room, `stone.ts` measures it to the first line of text and never draws the stone below half size.
