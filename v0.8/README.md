# Sproutweave 生息之島 — v0.8 Restoration & evolution preview

Standalone, dependency-free HTML5 preview. The repository root stays on v0.7. v0.8 adds two recovery puzzles and visible, reversible ecological evolution.

## Restoration
- Woodland recovery: 16 actions; a fragmented forest, lakes and interfering houses. Goals: quiet forest ≥6, golden deer ≥1, disturbance ≤0.
- Wetland recovery: 18 actions; fragmented water, interfering houses and shore flowers. Goals: clean lakes ≥5, golden waterbird ≥1, disturbance ≤0.
- Each turn: place one of three offered items or remove an existing object. Removal also costs one action; seeded tiles don't count as turns. Finder locates disturbing houses when removal is selected.
- Preview includes actual before/after goal counts, score and animal/evolution changes. Meet all three goals to finish early, or finish automatically at the action limit.

## Evolution
Every qualifying connected region grants an evolution independently. Count orthogonal neighbours only.
- Ancient grove: 6 quiet trees + 1 adjacent clean lake (+40 points).
- Lotus wetland: 4 clean lakes + 2 adjacent flower fields (+30 points).
- Golden deer: 6 quiet trees + 2 adjacent clean lakes (+90 points).
- Golden waterbird: 5 clean lakes + 3 adjacent flower fields (+70 points).
- Habitat loss reverses the evolution and removes its score/rare animal, but the discovery remains in the collection. The rare variants use the original animal sprites with distinct scale and gold accents.
- Active evolutions are visible on the island: mature grove, lotus flowers and rare animals with gold highlights. Discovery guide exposes requirements and collection state in all six languages.
- Classic v0.7 challenges and legacy free build remain available. Evolution mechanics apply to challenge/restoration, not legacy free build.

## Persistence & performance
v0.8 writes only its own versioned save keys. On first start it copies v0.7 settings, free-build island, completed records and achievements, never its unfinished challenge. Existing v0.7 saves are unchanged. The renderer caches terrain, ecology overlay and model by board revision. Lotus decorations are baked into terrain; rare creatures remain within the existing cap and optional effects retain adaptive quality. No external dependencies or new fetched textures.

## Run & verify
Any static server (e.g. `python -m http.server 8080`).
`node logic-test.cjs`: base challenge regressions, 400 seeded offer sequences, restoration solutions, demolition preview, independent turn counters, saved restoration, reversible evolution and actual creature arrival/departure, permanent collection, six languages, settlement, v0.7 save separation and old free build.
Append `?debug=1` for frame diagnostics. Device-specific FPS and longer-term balance need playtesting.

### v0.8.1
Localised the brand subtitle, tagline and browser title in all six languages. Demolition labels now describe removal and keep the tool selected while disturbance sources remain. Daily-quest bonuses are free-build only, so challenge placement previews exactly match the score change. Rare deer appear nearer the front of their forest.
