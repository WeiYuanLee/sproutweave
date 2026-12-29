# Sproutweave 生息之島 — v0.14–v0.18 cumulative expansion preview

The stable root remains at v0.10. All archived releases, including v0.12.1 and v0.11.2, are unchanged.

## Expansion releases
- v0.14: levels 43–48, turn-based habitat maturation and resident wildlife. Only committed actions advance growth; habitat disruption resets its progress.
- v0.15: levels 49–54, six irregular islands with actual non-buildable open sea and exposed coastlines.
- v0.16: levels 55–60, six specialist constructions (apiary, bridge, reeds, reserve, orchard, lookout) and ecological combinations. Specialist constructions are introduced in the new challenge decks, not the original free-build palette.
- v0.17: ten named archipelago regions with sequential campaign unlocking and regional progress. This is a campaign map, not a separate open-world mode.
- v0.18: subtle ambient animation, habitat maturation feedback, and a render of the completed island at settlement. Existing art and sound are retained; reduced-motion and quality settings remain available.

Each directory has its own release.js and local save key. On first launch, it imports the newest available prior save (including collection, settings, campaign and daily progress). No earlier save is overwritten. All 42 original campaign levels and 56 daily layout variants retain their original rules. The final release has 60 authored levels and 180 possible campaign stars; all six existing languages are supported. No new media downloads or backend are required.

Validation: run `node logic-test.cjs` for v0.13 regression and `node expansion-test.cjs` for all five cumulative releases, authored solutions, preview parity, migration, daily layouts and maturation timing. Browser/device performance must be evaluated separately.

## Island collection (v0.13)
Cleared campaign and daily runs automatically archive their actual final layout, ecology, season, score, stars, turns and wildlife. An island is improved by more stars, then score, then fewer turns; failed or weaker replays never replace it. The album maintains one best island per campaign level and the newest 365 daily islands. Free build can manually collect up to 12 distinct layout/season snapshots; duplicate saves are refused, and an individual free island can be removed with two deliberate clicks. Browse the three album categories in pages, inspect one selected island and export the rendered scene as a PNG. The album uses the existing WebP sprites and actual isometric terrain renderer, no additional media downloads. It stores compact data instead of images and pauses background animation while open. Album previews reproduce the saved layout and conditions, with a static pose of captured wildlife; they are read-only and cannot affect run progress. Six languages supported.

Separate v0.13 save keys import v0.12 settings, campaign records, daily records, all current daily run data and active campaign once, leaving v0.12 untouched. Older completed islands cannot be reconstructed from score-only records: their progress remains, but players need to replay to collect the actual layout. All earlier levels and daily puzzles are unchanged.

## Interface polish (v0.12.1)
Decorative platform emoji have been removed from menus, score and turn labels, challenge and daily mission names, seasons, weather, alerts and the field guide. Sound, guide, home, settings, status and locked controls use a consistent compact monochrome line icon set. Stars and checkmarks still convey rating and completion; construction objects and known discoveries use the original WebP artwork. No external icon dependencies or new animation work were added. Puzzle rules, original art and v0.12 save keys are unchanged.

## Daily island challenges (v0.12)
A separate menu mode has a new date-seeded island each calendar day (the device's local date; same date means the same puzzle and offers). Play the current day or any of the preceding six days without unlocking campaign levels. Seven new hand-authored scenario types combine forest, lotus habitat, green homes, protected migration corridors, drought, rain and breeding. A weekly rotation/reflection cycle gives 56 tested layout variants; the date also determines the secondary/random offer order. This is a finite rotating puzzle pool, not an endless procedural level generator.

Each daily puzzle uses three visible ecological goals and a fixed turn budget. The usual main goal + at least one bonus rule applies. After all three goals, settle or continue building for a higher score. A personal record ranks clearing first, then stars, score, and finally fewer turns on ties; the best recorded tuple represents one actual run, rather than mixing metrics from different runs. The seven-day screen shows dates, best results, cleared-day count and stars. No global rankings or server are required.

The seven-day archive preserves independent unfinished games by date, alongside the separate campaign and free-build save. Finished daily games can be replayed indefinitely while in the archive; the best record survives worse attempts. A daily challenge does not modify campaign level unlocks, campaign stars or campaign/global best score, while the common discovery guide and lifetime placement achievements can still grow. All six interface languages are supported. At midnight an already-open run retains its original date; returning to the menu or re-opening the daily picker checks the current date. Records are local to the browser/device.

## Interface refinement (v0.11.2)
The island is prioritized in the responsive layout. The HUD retains score and turn progress; remaining buildable cells appear beside the find-empty control. All three challenge cards display their actionable conditions in larger text than the short name, without requiring a click. The next unfinished goal is highlighted within its own card, with extra details available via its hint. All goals, ecological state, weather rules, and detailed construction impacts have contextual tap/click hints. Immediate warnings appear only when relevant. Cosmetic spring/summer/autumn/winter appearance and language now live in Settings; appearance has no effect on ecology, weather, or turn progression. Gameplay, 42 campaign levels, and original assets are unchanged.

## Campaign
42 authored 6×6 levels, seven pages of six levels, and 126 possible stars. Levels 1–36 retain their rules and deterministic offer decks. Levels 37–42 introduce dynamic ecological events in the same ordered challenge campaign. Clearing level 36 unlocks level 37. Each level has one main and two bonus objectives; complete the main plus at least one bonus to pass. The three-star decision dialog, replay, free build, and automatic save remain.

## Dynamic ecology (levels 37–42)
Events advance only after a confirmed placement or demolition, never in real time. A forecast shows the current weather, next event, turns remaining, and ecological rules. The player can preview the exact next board, weather, animal and score effects before committing.

- Fair weather: normal ecology, prepare for the upcoming event.
- Drought: a clean lake without an orthogonally adjacent quiet tree or other clean lake dries temporarily. Dried lakes retain their tiles but lose water availability, water-related habitat and 12 score points; a tree or linked lake restores them even during drought. The maximum number of retained clean lakes during the dry period is preserved as this run's drought record.
- Rain: lakes refill. Flowers next to at least two clean lakes flood temporarily unless adjacent to a quiet tree or rock. Flooded flowers temporarily lose pollinator/shore roles, affect animal and green-home habitat, and subtract 8 points. Sheltered shore flowers count towards special goals.
- Breeding season: maintain the same qualifying nursery site for two consecutive committed breeding turns. A duck nursery is a clean lake with at least two adjacent quiet trees or usable flower tiles, including at least one flower. A deer nursery is a clean lake bordering a quiet forest of at least three trees, where the forest has at least two bordering clean lakes. Each qualifying site can host one offspring (+25 duckling or +35 fawn). If the habitat is lost the young animal leaves; reestablish consecutive qualifying turns to recover. The smaller original wildlife sprites animate within the existing creature budget.
- The final levels combine weather phases; level 42 also includes protected trees, ridge, shoals and migration corridors.
- Weather effects are a deliberately simplified game ecology, not a scientific simulator.

## Compatibility and implementation
The v0.13 release uses new local-storage keys. The v0.12 migration is described above. The v0.12 release also used separate keys. On first launch it imports valid v0.11 settings, records, free-build island and unfinished campaign challenge; v0.10 and older save migration is retained. Earlier version records are not altered. Weather state uses turn-based deterministic data, and the previous turn's nursery state and drought record are saved along with the active challenge. The game does not fetch new runtime assets: original WebP art, cached Canvas 2D terrain/overlay, capped creature animations and an inexpensive rain effect. Reduced-motion preference disables rain animation.

daily.js defines independent daily puzzle generation; daily-ui.js holds daily menu, archive, localized result and record rendering. daily-plans.cjs contains test-only reference solutions and is not loaded by the page. levels.js defines campaign schedules and objectives. ecology.js analyzes event-aware habitats, event-ui.js holds six localized weather interfaces, scene.js draws conditions and young wildlife. level-plans.cjs contains test-only solutions and is not loaded by the page.

## QA
Run node logic-test.cjs. All 42 levels have verified legal three-star solutions, including 365 reference campaign actions. Tests cover 126 stars, deterministic offers, forecast/commit equivalence, reversible weather and breeding, drought record, reload, legacy migration, immutable terrain, three-star prompt behavior, six locales, contextual hints, compact HUD, nonmutating season settings, and free-build regression. Daily regression tests cover every one of 56 variants (248 legal actions, 168 daily stars), deterministic offers, valid transformed terrain/corridors, daily best comparison, two simultaneous daily saves and a campaign save, date rollover across year boundary, v0.11 migration and six locales. Native Canvas render checks use the original assets. Actual mobile frame rate and balance require device playtesting.

Album QA covers automatic clear snapshots, weaker/failed replay protection, immutable free-build snapshots, duplicate refusal, confirmed removal, read-only painting, six locales, one-time v0.12 import and unchanged earlier saves. Actual mobile performance requires device playtesting.
