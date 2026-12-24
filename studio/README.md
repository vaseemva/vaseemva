# Studio

The code that draws the profile. Plain Node, no packages.

- `node studio/build.mjs` redraws everything in `assets/`.
- Words live next to the drawings: `hero.mjs` (name, tagline), `passbook.mjs` (career rows), `flow.mjs` (tap Pay), `notes.mjs` (projects), `ticker.mjs` (toolkit, link buttons).
- `live.mjs` draws the coin city from real GitHub data. `.github/workflows/art.yml` runs it every night and after any change in this folder.
- Every piece holds still for people who turn on "reduce motion".
- `glyphs.json` holds letter outlines from Rozha One, Anek Latin and Doto, all under the SIL Open Font License.
