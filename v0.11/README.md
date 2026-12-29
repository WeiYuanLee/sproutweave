# Sproutweave 生息之島 — v0.11.2 dynamic ecology & interface preview

The stable root remains at v0.10. All archived releases, including the v0.10 preview, are unchanged.

## Interface refinement (v0.11.2)
The island is prioritized in the responsive layout. The HUD retains score and turn progress; remaining buildable cells appear beside the find-empty control. All three challenge cards display their actionable conditions in larger text than the short name, without requiring a click. The next unfinished goal is highlighted within its own card, with extra details available via its hint. All goals, ecological state, weather rules, and detailed construction impacts have contextual tap/click hints. Immediate warnings appear only when relevant. Cosmetic spring/summer/autumn/winter appearance and language now live in Settings; appearance has no effect on ecology, weather, or turn progression. Gameplay, 42 levels, original assets, and v0.11 save keys are unchanged.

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
The v0.11 release uses separate local-storage keys. On first launch it imports valid v0.10 settings, records, free-build island and unfinished challenge; older save migration is retained. Existing v0.10 records are not altered. Weather state uses turn-based deterministic data, and the previous turn's nursery state and drought record are saved along with the active challenge. The game does not fetch new runtime assets: original WebP art, cached Canvas 2D terrain/overlay, capped creature animations and an inexpensive rain effect. Reduced-motion preference disables rain animation.

levels.js defines schedules and objectives. ecology.js analyzes event-aware habitats, event-ui.js holds six localized weather interfaces, scene.js draws conditions and young wildlife. level-plans.cjs contains test-only solutions and is not loaded by the page.

## QA
Run node logic-test.cjs. All 42 levels have verified legal three-star solutions, including 365 reference campaign actions. Tests cover 126 stars, deterministic offers, forecast/commit equivalence, reversible weather and breeding, drought record, reload, legacy migration, immutable terrain, three-star prompt behavior, six locales, contextual hints, compact HUD, nonmutating season settings, and free-build regression. Native Canvas render checks use the original assets. Actual mobile frame rate and balance require device playtesting.
