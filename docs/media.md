# Media the site shows, and how to remake it

Nothing here is drawn by hand. Each file comes from the product it shows; when
that product changes, run its line again. A path after `@` is in that commit, before the product was rebuilt.

| File | Made from | How |
|---|---|---|
| `public/work/<deck>/*.webp` | each product's own screenshots | `node scripts/import-screens.mjs`; `src/products/screens.json` records the source of each |
| `public/media/games/<game>.mp4`, `.webp` | automated-game-livestream-engine | there: `node tools/render/clip.mjs <game> out.mp4 <from-sec> 8`; then `ffmpeg -i out.mp4 -vf "crop=1080:1080:0:170,scale=480:480" -an -c:v libx264 -crf 29 -pix_fmt yuv420p -movflags +faststart <game>.mp4` and one frame as WebP |
| `public/media/visor.glb` | iot-ai-visor-with-own-ai-api, `@acb8e11`, its version 6 model (today: `hardware/out/assembly.glb`, from `hardware/run.sh`) | keep the `closed/` parts without `head`, each named after its part; then `npx @gltf-transform/cli` `weld`, `simplify --ratio 0.35 --error 0.0006` and `quantize` |
| `public/media/visor.webp` | the same model | `@acb8e11 hardware/viewer/render_hero.cjs`, shot `hero_no_head` |
| `public/media/knight.bin`, `visor.bin` | the game engine's `Knight.glb` (KayKit, CC0) and `visor.glb` | `node scripts/carve-shapes.mjs <Knight.glb> public/media/visor.glb` |
| `public/media/voice-*.mp3` | the game engine's Vietnamese voice pack (VieNeu-TTS, synthetic) | `ffmpeg -i line.ogg -b:a 80k`; the bars in `VoiceSamples.astro` are its loudness |
| `src/components/trading-baskets.json` | auto-trading-terminal, `@aeeeb20 docs/evidence/app-engine-validate-raw.json` | `[hold, bot]` of each row, sorted by `hold` |
| `public/media/share.jpg` | this site | the home page at 1200×630 |

Trading screens use made-up demo data. Never import a screenshot of a real account.
