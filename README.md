# Sproutweave 生息之島 — v0.10 terrain campaign

v0.10 is now the stable repository root. The archived v0.7.1, v0.8, v0.9.1 and v0.10 preview URLs remain available. The root and v0.10 preview share the same v0.10 save keys on the same browser and origin.

## Campaign
- 36 authored 6×6 puzzles, six numerical pages (six levels per page). The first 24 levels retain their rules, decks, and objectives.
- Each level has a main objective and two bonus objectives. Complete the main objective and at least one bonus objective to clear the level. Three goals earn three stars. Completing all three opens a localized decision dialog: continue building or advance. At the turn limit the normal result screen settles automatically.
- Replay to improve stars, score, or fewest clear turns. All 36 levels have legal deterministic three-star solutions. Demolition is available from level six onward.
- Main menu has Challenge and Free Build; free build is unchanged.

## New chapter: terrain and conservation (levels 25–36)
- Mountain ridges and shallow sea are immutable obstacles, not ordinary rocks or lakes; they do not consume actions and cannot be built on or demolished. Shallow sea does not count as freshwater.
- Protected trees, houses, and other pre-seeded objects are locked. They still participate in the ecological model (including house disturbance).
- The numbered pairs of protected trees are linked through orthogonally adjacent, quiet forest tiles. A continuous path earns a wildlife corridor; an adjacent clean freshwater lake and a forest component of at least three tiles allow deer migration. Disturbance or demolition can break a corridor and remove migration.
- Gold diamonds identify protected cells; ridge/sea badges identify obstacles. Gold routes are connected forest, mint routes support migration. Placement previews mark projected path changes; interrupted paths turn orange. The live terrain panel explains restrictions, the corridor state, and migration requirements in all six locales.
- The twelve new levels progress from a single mountain pass to protected villages, multiple forest pathways, shorelines, and an integrated living reserve. Level 25 unlocks after clearing level 24.

## Data and compatibility
`levels.js` defines level numbers, seeded objects, immutable terrain, corridor endpoints, objectives, turn limits, and decks. `ecology.js` is the pure cached ecological model; `terrain-ui.js` displays localized terrain rules and route feedback. `level-plans.cjs` contains QA-only reference solutions and never loads in the browser.

v0.10 uses separate local-storage keys. On first launch, it copies existing v0.9 settings, records, discoveries, free-build data, and any valid unfinished challenge; it leaves v0.9 data intact. If no v0.9 data exists, the previous settings migration still applies. Active progress and completed records are autosaved independently.

## Tests
Serve with a static server. Run `node logic-test.cjs`.
Coverage: 36 legal three-star solutions, 335 campaign actions via actual gameplay logic, 108 stars, deterministic offers, sequential unlock, replay, two-star clear, three-star prompt and reload, failed-main-goal handling, automatic settlement, exact score previews, immutable terrain, exclusion from empty/removal finders, path connectivity and forecast, reversible migration and animated movement, six locales, saved-state validation, v0.9 migration, and free-build regression.

The original raster sprite set is reused. No new runtime dependencies or image downloads. Terrain and ecological overlays use the existing cached Canvas 2D pipeline. Native Canvas renders were checked with original assets; real-device frame rate and difficulty tuning remain to be playtested.
