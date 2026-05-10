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

3D models in `public/models/` are currently **procedural placeholders** built
from Three.js primitives. Swap in real CC-licensed GLB models from Sketchfab
(see "Asset attributions" below) to upgrade the hero stage.

## Asset attributions

- **Cries** — sourced from Pokémon Showdown
  (`https://play.pokemonshowdown.com/audio/cries/`). Used widely in
  community Pokémon projects.
- **Sprites** — official front sprites served from PokeAPI's GitHub
  (`raw.githubusercontent.com/PokeAPI/sprites`).
- **3D models** — placeholder primitives (no third-party assets bundled).
  Replace with CC-BY / CC0 GLB files from Sketchfab or another licensed
  source, dropping them in `public/models/{bulbasaur,charmander,squirtle}.glb`.

Pokémon names, species, sprites, and biological data © Nintendo / Game Freak /
The Pokémon Company. This is a non-commercial fan study; all marks belong to
their owners.
