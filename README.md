# Sproutweave 生息之島 — v0.6 / Living Island

A dependency-free HTML5 isometric ecological building game. This update preserves the v0.5 scoring,
six languages, achievements, daily quests, free-build saves, challenge progression and sound effects.

## Run
Serve the directory with any static server (for example `python -m http.server 8080`).
No npm install, build step or external asset fetch is required.

## Architecture
- `game.js`: original rules, persistence, locale strings, HUD, input and audio; score cache invalidated on board mutation.
- `scene.js`: cached terrain and ocean, original compressed sprite assets, depth ordering, time-based wildlife animation, local effects, adaptive optional particle count, tab visibility suspension.
- `style.css`: responsive desktop and mobile UI.
- `assets/*.webp`: original, generated and optimized game artwork. The raster lake and remove tool icons are procedurally authored.

## Controls
Select an item, then tap a tile to preview. Tap it again or choose confirm to place it.
Keyboard: focus the island, use arrow keys and Enter/Space.
Three challenge choices are sampled without replacement.

## Compatibility
Keeps `sproutweave-save` localStorage format. No breaking score-rule changes.
Desktop and mobile target 60 FPS; adaptive quality reduces decorative effects if sustained frame pacing worsens.
Append `?debug=1` to the URL to display draw FPS, RAF FPS, average render CPU time, and adaptive quality mode.
YouTube Playables SDK integration and physical iOS/Android measurements are future validation tasks.

### v0.6.1 — Empty tile finder
- The last eight unoccupied cells receive a high-contrast, top-most marker. The finder button selects the next empty cell directly for confirmation; it never places an item automatically.
- In-progress challenges now resume from a separate local storage key, including tile layout, score bonus, season, and available choices. Completed challenges clear the saved session. Previous versions did not save active challenges, so an already-open legacy session cannot be migrated on reload.
