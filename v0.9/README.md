# Sproutweave 生息之島 — v0.9 campaign preview

The challenge and restoration modes are unified into a single ordered campaign. The repository root stays on the stable v0.7.1; v0.8 remains separately playable.

## Campaign
- 24 authored 6×6 puzzles. Select levels via four numerical pages (6 levels per page), not via ecology categories.
- Every level has one main objective and two bonus objectives. Complete the main objective and at least one bonus objective to finish early or pass at the turn limit. Three objectives earn three stars. The next level unlocks permanently; replay levels to improve stars, best score and fewest clear turns.
- The first five levels teach forest connectivity, waterbirds, pollinators, fox habitats and green homes. Level six introduces demolition and recovery. Later levels combine these concepts with ancient groves, lotus wetlands and rare wildlife. Demolition stays available from level six onward, for strategic correction.
- Action budgets range from 7 to 24. Some levels begin with a damaged or incomplete island; pre-existing tiles do not consume turns.
- Each level uses a deterministic three-choice offer deck. The same level and turn always offer the same objects; all 24 levels have a verified legal 3-star solution. No random difficulty wall or daily score bonuses in challenge mode.
- All six languages cover level names, selection, main/bonus objectives, results and unlock messages.
- Main menu has only Challenge and Free Build. Free build is unchanged.
- Active challenge is automatically saved. Choosing a different level replaces the active run (the selection menu explains this). Completed records and the evolution collection persist.

## v0.9.1 — Three-star decision
- Confirming a placement that completes all three goals opens a localized in-game dialog. Next level settles records and starts the next level in one action; Keep building dismisses it and remembers the choice for this run, including across reloads.
- Previewing a possible third star does not open the dialog. The optional finish button remains available for two-star clears and after continuing. If no turns remain, the normal results screen opens instead; the final level offers Finish challenge.
- Local storage keys and earlier level records are unchanged.

## Data and compatibility
`levels.js` defines level numbers, layouts, rules, turn limits, and decks. `campaign-ui.js` displays the campaign; `ecology.js` remains the pure cached ecological model. Reference solutions in `level-plans.cjs` drive automated QA but do not load into the browser.
v0.9 uses its own local-storage keys. It copies v0.8 settings, free-build island, records and discoveries while keeping previous versions untouched. The new sequential campaign starts at level 1; former named-mode clear records are not equivalent to new numbered clear records.

## Tests
Serve with a static server. Run `node logic-test.cjs`.
Coverage: all 24 levels and 233 reference actions via gameplay; exact score preview; 72 possible stars; fixed offer decks; 2-star clearance and sequential unlock; replay and failed-main-goal handling; end-of-budget settlement; demolition and pressure finder, reversible evolution, save/resume, six locales, separate saves and free-build regression.
The original raster sprite set and cached canvas renderer remain unchanged. No external runtime dependencies or additional fetched image assets. Real-device frame rate and difficulty tuning still need playtesting.
