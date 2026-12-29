# Sproutweave 生息之島 — v0.7 Ecology strategy

Dependency-free HTML5 game, using the original v0.6.1 sprites and Canvas renderer.

## What's new
- A compact 6×6 island, 24-turn budget, three measurable objectives per theme, and early successful finish.
- Forest sanctuary, Waterbird haven, Green village, and unlockable Spirit realm. Completing all three goals earns a permanent theme badge; the first clear unlocks Spirit realm. Best goals and score are recorded by theme.
- Four-neighbour ecology: connected **quiet** trees and **clean** lakes are determined by excluding any tree or lake with an orthogonally adjacent house. A disturbed tile subtracts 12 points and cannot form a valid habitat.
- Deer use clean lakes adjacent to a quiet forest of at least three trees; foxes use rocks by such a forest; ducks require clean lakes beside quiet trees or flowers; pollinators need quiet trees; green homes need adjacent trees and flowers, and no adjacent lake.
- The live mission panel displays actual counts and placement previews. Positive/negative chips and top-most visual markers explain changes; tap an occupied tile to inspect. Disturbed water changes colour and animals appear/disappear with real habitat eligibility.
- Two of the three distinct offers rotate among relevant mission materials; the third is drawn from the other types. No random score rewards in challenge mode.
- Keep free-build rules and expansion unchanged. Challenge progress is saved after each action. v0.7 uses separate keys so v0.6.1 saves and records remain untouched; language, sound and the legacy free-build island are copied on first launch.

## Run and test
Serve with any static server (e.g. `python -m http.server 8080`). No npm or network asset fetching required.
`node logic-test.cjs` checks all four objective layouts, hundreds of seeded offer sequences, placement preview and actual habitat loss, creature disappearance, inspection, reload and persistence, unlock, early/automatic conclusion and free-build compatibility.
Append `?debug=1` for opt-in frame diagnostics. Visual performance remains a target pending physical device testing.

## Implementation
- `ecology.js`: pure board analysis and mission rules.
- `eco-ui.js`: localised objective/inspection/impact/reward UI in six languages.
- `game.js`: interaction, original audio, score, mode, persistence. The score and ecology are cached per board revision; previews compute only on input.
- `scene.js`: original terrain/sprite composition; new ecology overlay is separately cached, with no per-frame ecosystem recalculation.
- `style.css`: responsive interface.
- `assets/`: unchanged v0.6.1 WebP sprites.

### v0.7.1
The brand subtitle, tagline and browser title now follow all six languages. Existing gameplay and v0.7 storage keys are unchanged.
