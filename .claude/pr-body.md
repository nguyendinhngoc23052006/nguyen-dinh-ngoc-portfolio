Rebuilds the portfolio so a visitor sees everything I have made, and fixes the galleries whose arrows did nothing.

The home page opens on a jade stone made of particles (Ngọc means jade). As the reader scrolls, the same particles become each product: an organisation, real trading results, a game hero, the visor's own CAD model, and a sound wave that moves with the audio.

## Changes
- **Products:** six I built for myself (Auto Trading Terminal, Live Game Engine, AI Visor, Voice Studio, Cloud AI Engine, Firmware Hub) join the three built at work, each with its own page. The site and the CV keep the two groups apart.
- **Galleries:** the site's security policy refused the script on the product pages, so only the browser's scrollbar arrows worked. On the home page, one hidden gallery stopped all those after it. There is now one pair of arrows, with thumbnails, swipe and keys.
- **CV:** new summary, skills and products, in English and Vietnamese, two pages each.
- **Tests:** the browser tests now run on the built site, since only the build carries the real security policy. They open every gallery and click through it.
- **New dependency:** three.js, for the particles and the 3D visor. It loads after the words.

## Honest limits
- The trading figures are backtests, and the page says so. Its screens use demo data.
- Not measured on a real phone or graphics card.
- Abuse case: the page shows my email and phone, which can be scraped. Both were already public here, and nothing new is exposed.

## Self-check
- [x] base = main; exactly one PR
- [~] no migrations
- [x] tests/lint/typecheck green; happy AND unhappy paths exercised; e2e green
- [x] scripts named exactly `lint`, `typecheck`, `test`, `e2e`
- [x] nothing hardcoded that belongs in config; no secret in code
- [~] no irreversible actions
- [x] no avoidable debt; memory updated and pruned
- [~] no migrations to explain
- [x] reviewers ran — `.claude/review/*` verdicts refreshed this PR
- [x] every subagent dispatched on a model below the orchestrator's

## For you
**What changed:** a new home page, a page for every product, working galleries and an updated CV.
**What you do next:** open the preview link on your phone and your computer, then say "merge it into main".
**How to roll it back:** revert this PR; the old site returns on the next deploy.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01SV2i4JYdiVCd1ikQw7EZwW
