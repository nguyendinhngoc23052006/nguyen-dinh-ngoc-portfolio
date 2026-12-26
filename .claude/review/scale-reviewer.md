# Scale Review — portfolio overhaul

**Date:** 2026-12-26
**Branch:** `claude/peaceful-maxwell-zbsyo7`

**Verdict:** APPROVE after fixes. No blockers. Reviewed from code and file sizes, not on a real device.

- Applied: the stone draws before the two sampled shapes arrive, and a phone stops reading them early; game stills load near their section; reel images are lazy; the visor model went from 2.1 MB to 0.5 MB.
- Left as is: the reel uses the full screenshots (up to 129 KB each), and the shapes are generated in one go at start.
- Loops stop when their section is off screen or the tab is hidden; a slow device draws fewer grains.
