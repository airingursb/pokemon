# Pokédex Studio

A naturalist-notebook 3D Pokédex showcase site.

- **Spec:** `docs/superpowers/specs/2026-05-10-pokedex-design.md`
- **Plan:** `docs/superpowers/plans/2026-05-10-pokedex-phase-0-1.md`

## Run

```bash
npm install
npm run fetch-pokemon   # one-time: pulls PokeAPI data into src/data/pokemon.json
npm run dev
```

Open the URL Vite prints (e.g., `http://localhost:5173`).

## Phase 0+1 status

Featured: Bulbasaur · Charmander · Squirtle.

3D models loaded from real GLB assets in `public/models/`. If a GLB ever
fails to load, the viewer falls through Suspense to procedural Three.js
primitives in `src/components/stage/ProceduralPokemon.tsx`.

## Asset attributions

- **Cries** — sourced from Pokémon Showdown
  (`https://play.pokemonshowdown.com/audio/cries/`). Used widely in
  community Pokémon projects.
- **Sprites** — official front sprites served from PokeAPI's GitHub
  (`raw.githubusercontent.com/PokeAPI/sprites`).
- **3D models** — community-curated GLBs from
  `Pokemon-3D-api/assets` (Draco-compressed; vendored into
  `public/models/`). Original models authored by Sketchfab community
  artists; the upstream project documents fan-art / fair-use posture for
  non-commercial use.

Pokémon names, species, sprites, and biological data © Nintendo / Game Freak /
The Pokémon Company. This is a non-commercial fan study; all marks belong to
their owners.
