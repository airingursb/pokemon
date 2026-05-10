# Pokédex Studio — Phase 0+1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a viewable, runnable Pokédex Studio at `npm run dev` showing 3 starter pokemon (Bulbasaur / Charmander / Squirtle) with full feature set: 3D models, view-mode switching, stats, type matchup, cry audio, signature moves, evolution chain, forms, compare, and habitat module — all in the naturalist-notebook aesthetic.

**Architecture:** Vite + React + TypeScript SPA. Build-time PokeAPI fetch produces a static `pokemon.json`. Zustand single store drives selection. R3F for 3D, plain DOM for UI. Three component layers: `shell` (page chrome), `stage` (3D/sprite center), `modules` (right + bottom info blocks). Tailwind v4 with custom theme tokens for the cream/sage/serif palette.

**Tech Stack:** Vite 5 · React 18 · TypeScript 5 · @react-three/fiber + @react-three/drei · framer-motion · zustand · Tailwind v4 · Vitest + @testing-library/react · Google Fonts (Cormorant Garamond / Inter / JetBrains Mono)

**Spec:** `docs/superpowers/specs/2026-05-10-pokedex-design.md`

---

## File Structure (final state after this plan)

```
pokemon/
├─ scripts/
│  └─ fetch-pokemon.ts
├─ public/
│  ├─ models/                      bulbasaur.glb · charmander.glb · squirtle.glb
│  ├─ cries/                       001.ogg · 004.ogg · 007.ogg
│  ├─ habitats/                    kanto-grassland.svg
│  └─ textures/paper.png
├─ src/
│  ├─ data/
│  │  ├─ pokemon.json              (generated)
│  │  └─ pokemon.fixtures.ts       (hand-written funFact + rarity overrides)
│  ├─ components/
│  │  ├─ shell/
│  │  │  ├─ Header.tsx
│  │  │  ├─ Sidebar.tsx
│  │  │  ├─ DetailsPanel.tsx
│  │  │  └─ BottomStrip.tsx
│  │  ├─ stage/
│  │  │  ├─ HeroStage.tsx
│  │  │  ├─ ModelViewer.tsx
│  │  │  ├─ SpriteStage.tsx
│  │  │  ├─ ViewModeToggle.tsx
│  │  │  ├─ TipNote.tsx
│  │  │  └─ ActionBar.tsx
│  │  └─ modules/
│  │     ├─ PokemonDetails.tsx
│  │     ├─ StatsBars.tsx
│  │     ├─ FieldNotes.tsx
│  │     ├─ TypeMatchup.tsx
│  │     ├─ MovesList.tsx
│  │     ├─ Habitat.tsx
│  │     ├─ Forms.tsx
│  │     ├─ Evolution.tsx
│  │     └─ Compare.tsx
│  ├─ store/
│  │  └─ useDexStore.ts
│  ├─ lib/
│  │  ├─ types.ts
│  │  ├─ type-effectiveness.ts
│  │  ├─ type-effectiveness.test.ts
│  │  └─ audio.ts
│  ├─ styles/
│  │  ├─ tokens.css
│  │  └─ globals.css
│  ├─ App.tsx
│  └─ main.tsx
├─ index.html
├─ vite.config.ts
├─ tailwind.config.ts
├─ tsconfig.json
└─ package.json
```

---

## Task 1: Bootstrap Vite + React + TypeScript project

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`

- [ ] **Step 1: Scaffold Vite project (non-interactive)**

Run from `/Users/airing/Files/code/pokemon`:

```bash
npm create vite@latest . -- --template react-ts
```

If prompted "directory not empty," answer `Ignore files and continue`. The scaffold writes the standard React + TS Vite template.

- [ ] **Step 2: Install runtime dependencies**

```bash
npm install three @react-three/fiber @react-three/drei zustand framer-motion
```

- [ ] **Step 3: Install dev dependencies**

```bash
npm install -D tailwindcss@next @tailwindcss/vite@next vitest @testing-library/react @testing-library/jest-dom jsdom @types/three
```

- [ ] **Step 4: Replace `vite.config.ts` with Tailwind + Vitest config**

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
});
```

- [ ] **Step 5: Create `src/test-setup.ts`**

```ts
import '@testing-library/jest-dom';
```

- [ ] **Step 6: Update `package.json` scripts**

Open `package.json` and replace the `"scripts"` block with:

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "test": "vitest run",
  "test:watch": "vitest",
  "fetch-pokemon": "tsx scripts/fetch-pokemon.ts"
}
```

Also add `"tsx": "^4.0.0"` to `devDependencies`, then run:

```bash
npm install
```

- [ ] **Step 7: Verify dev server boots**

```bash
npm run dev
```

Expected: Vite reports a local URL (e.g., `http://localhost:5173`) and serves the default React+TS welcome page. Stop with Ctrl-C.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "Bootstrap Vite + React + TS + R3F + Tailwind v4"
```

---

## Task 2: Design tokens (CSS variables) and global styles

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/globals.css`
- Modify: `src/main.tsx`, `index.html`
- Add: `public/textures/paper.png` (placeholder — use a tileable subtle paper-noise image; you can fetch from Unsplash or use a plain near-transparent PNG until art is sourced)

- [ ] **Step 1: Create `src/styles/tokens.css`**

```css
:root {
  /* paper / structure */
  --paper:        #f5f1e8;
  --card:         #faf6ec;
  --rule:         #e4dcc4;

  /* sage greens */
  --sage:         #7a8c5c;
  --sage-soft:    #c8d6a8;
  --sage-tint:    #e8efd6;

  /* sticky note */
  --note:         #fff8e1;
  --note-edge:    #d4b56a;

  /* accents */
  --accent:       #d6738c;

  /* ink */
  --ink:          #3a3a2e;
  --ink-muted:    #7a6c5c;

  /* type colors (官方色降饱和 8%) */
  --type-normal:   #b8b09a;
  --type-fire:     #ee9868;
  --type-water:    #7c9fd8;
  --type-electric: #f4d88a;
  --type-grass:    #a5c47a;
  --type-ice:      #aedede;
  --type-fighting: #c75545;
  --type-poison:   #b07ab0;
  --type-ground:   #d8be73;
  --type-flying:   #aa9ae8;
  --type-psychic:  #f0739c;
  --type-bug:      #b3c14b;
  --type-rock:     #c5b576;
  --type-ghost:    #836bab;
  --type-dragon:   #8067e8;
  --type-dark:     #786a5d;
  --type-steel:    #c5c5d2;
  --type-fairy:    #efbcc7;

  /* shadows */
  --shadow-card:   0 1px 2px rgba(58,58,46,0.04);
  --shadow-soft:   0 4px 16px rgba(58,58,46,0.06);

  /* radii */
  --r-sm: 4px;
  --r:    8px;
  --r-lg: 12px;
}
```

- [ ] **Step 2: Create `src/styles/globals.css`**

```css
@import "tailwindcss";
@import "./tokens.css";

@theme {
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --color-paper: var(--paper);
  --color-card: var(--card);
  --color-rule: var(--rule);
  --color-sage: var(--sage);
  --color-sage-soft: var(--sage-soft);
  --color-sage-tint: var(--sage-tint);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-accent: var(--accent);
  --color-note: var(--note);
  --color-note-edge: var(--note-edge);
}

html, body, #root {
  height: 100%;
  margin: 0;
}

body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.55;
  position: relative;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image: url("/textures/paper.png");
  background-size: 320px 320px;
  mix-blend-mode: multiply;
  opacity: 0.5;
  pointer-events: none;
  z-index: 0;
}

#root {
  position: relative;
  z-index: 1;
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}

.label {
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 600;
  color: var(--sage);
  text-transform: uppercase;
}

.note {
  background: var(--note);
  border-left: 3px solid var(--note-edge);
  padding: 8px 12px;
  font-style: italic;
  font-size: 12px;
  color: var(--ink);
}

.card {
  background: var(--card);
  border: 1px solid var(--rule);
  border-radius: var(--r);
  box-shadow: var(--shadow-card);
}

.chip {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-weight: 600;
  color: var(--ink);
}
```

- [ ] **Step 3: Update `src/main.tsx` to import globals**

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Delete `src/index.css` and `src/App.css` (no longer used).

- [ ] **Step 4: Update `index.html` head**

Replace the contents of `<head>` with:

```html
<meta charset="UTF-8" />
<link rel="icon" type="image/svg+xml" href="/vite.svg" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Pokédex Studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

- [ ] **Step 5: Add a paper-noise placeholder texture**

Save a tileable pale-cream noise PNG to `public/textures/paper.png`. If you don't have one ready, create a 320×320 image filled with `#f5f1e8` and a 4–6% gaussian noise overlay. A solid placeholder is acceptable for this task; the file just needs to exist so the CSS reference doesn't 404.

```bash
# A placeholder-style fallback if you have no image tooling — generate a tiny
# valid PNG via base64 (single-pixel cream):
mkdir -p public/textures
node -e "require('fs').writeFileSync('public/textures/paper.png', Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/4ehHgAHbgK6OXl6XQAAAABJRU5ErkJggg==','base64'))"
```

(Replace later with a proper tileable noise texture for visual polish.)

- [ ] **Step 6: Verify boot**

```bash
npm run dev
```

Expected: page loads with cream `#f5f1e8` background, no console errors, Cormorant + Inter fonts loaded (check DevTools Network tab).

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "Add design tokens, global styles, paper texture, fonts"
```

---

## Task 3: Folder skeleton + placeholder shell layout

**Files:**
- Create empty stub files for: `src/lib/types.ts`, `src/store/useDexStore.ts`, all `src/components/{shell,stage,modules}/*.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create empty stub files**

```bash
mkdir -p src/components/shell src/components/stage src/components/modules
touch src/lib/types.ts
touch src/store/useDexStore.ts
touch src/components/shell/{Header,Sidebar,DetailsPanel,BottomStrip}.tsx
touch src/components/stage/{HeroStage,ModelViewer,SpriteStage,ViewModeToggle,TipNote,ActionBar}.tsx
touch src/components/modules/{PokemonDetails,StatsBars,FieldNotes,TypeMatchup,MovesList,Habitat,Forms,Evolution,Compare}.tsx
```

- [ ] **Step 2: Replace `src/App.tsx` with grid layout shell**

```tsx
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-4 border-b border-rule bg-card flex items-center justify-between">
        <div>
          <span className="text-lg font-display italic font-semibold">Pokédex Studio</span>
          <span className="ml-3 text-xs italic text-sage">Field studies of imaginary creatures ✦</span>
        </div>
        <div className="text-[11px] tracking-[1.5px] text-ink-muted uppercase">
          Gallery · Library · Notebook · Settings
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[220px_1fr_280px] gap-4 p-4">
        <aside className="card p-3 min-h-0">SIDEBAR</aside>
        <section className="card p-4 min-h-[480px]">HERO STAGE</section>
        <aside className="card p-3 min-h-0">DETAILS PANEL</aside>
      </main>

      <footer className="grid grid-cols-3 gap-4 p-4 pt-0">
        <div className="card p-3">FORMS</div>
        <div className="card p-3">EVOLUTION</div>
        <div className="card p-3">COMPARE</div>
      </footer>
    </div>
  );
}
```

- [ ] **Step 3: Verify the layout**

```bash
npm run dev
```

Expected: cream background, three-column main area with bordered card placeholders saying "SIDEBAR / HERO STAGE / DETAILS PANEL" and three footer cards "FORMS / EVOLUTION / COMPARE." All using design tokens.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "Add folder skeleton and placeholder shell layout"
```

---

## Task 4: Core types

**Files:**
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Write the type definitions**

```ts
// src/lib/types.ts

export type TypeName =
  | 'normal' | 'fire' | 'water' | 'electric' | 'grass' | 'ice'
  | 'fighting' | 'poison' | 'ground' | 'flying' | 'psychic' | 'bug'
  | 'rock' | 'ghost' | 'dragon' | 'dark' | 'steel' | 'fairy';

export const ALL_TYPES: TypeName[] = [
  'normal','fire','water','electric','grass','ice','fighting','poison',
  'ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];

export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type ViewMode = '3d' | 'sprite' | 'shiny';

export type Stats = {
  hp: number; atk: number; def: number; spa: number; spd: number; spe: number;
};

export type Move = {
  name: string;
  type: TypeName;
  power: number | null;
  pp: number;
};

export type EvolutionStage = {
  id: number;
  name: string;
  trigger?: string; // e.g., "Lv 16"
};

export type Pokemon = {
  id: number;
  name: string;
  species: string;        // "Seed Pokémon"
  number: string;         // "N° 001"
  types: TypeName[];
  height: number;         // meters
  weight: number;         // kilograms
  habitat: string;        // PokeAPI habitat slug
  rarity: Rarity;
  stats: Stats;
  dexEntry: string;
  funFact?: string;
  evolution: EvolutionStage[];
  signatureMoves: Move[];
  cryUrl: string;
  spriteUrl: string;
  shinySpriteUrl: string;
  modelUrl: string;
};
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/types.ts
git commit -m "Add core types"
```

---

## Task 5: Type effectiveness library (TDD)

**Files:**
- Create: `src/lib/type-effectiveness.test.ts`, `src/lib/type-effectiveness.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/lib/type-effectiveness.test.ts
import { describe, it, expect } from 'vitest';
import { getMatchups } from './type-effectiveness';

describe('getMatchups', () => {
  it('grass alone — weak to fire/ice/poison/flying/bug, resists water/grass/electric/ground', () => {
    const m = getMatchups(['grass']);
    expect(m.weakTo.sort()).toEqual(['bug','fire','flying','ice','poison'].sort());
    expect(m.resists.sort()).toEqual(['electric','grass','ground','water'].sort());
    expect(m.immune).toEqual([]);
    expect(m.strongAgainst.sort()).toEqual(['ground','rock','water'].sort());
  });

  it('grass+poison (Bulbasaur) — combines: 4× to psychic? no, just dual; weak to fire/ice/flying/psychic; resists water/electric/grass/fairy/fighting', () => {
    const m = getMatchups(['grass','poison']);
    // Bulbasaur weakness: fire, ice, flying, psychic (each 2×); the matrix multiplies.
    // 4× weaknesses are flagged separately if any.
    expect(m.weakTo).toContain('fire');
    expect(m.weakTo).toContain('ice');
    expect(m.weakTo).toContain('flying');
    expect(m.weakTo).toContain('psychic');
    // resistances: water, electric, grass, fairy, fighting (and ground 0.5 from grass × 1 from poison = 0.5)
    expect(m.resists).toContain('water');
    expect(m.resists).toContain('grass');
    expect(m.resists).toContain('fighting');
    expect(m.resists).toContain('fairy');
  });

  it('ghost+dark — immune to fighting, normal, psychic', () => {
    const m = getMatchups(['ghost','dark']);
    expect(m.immune.sort()).toEqual(['fighting','normal','psychic'].sort());
  });
});
```

- [ ] **Step 2: Run test — expect failure**

```bash
npm run test -- type-effectiveness
```

Expected: FAIL with module-not-found.

- [ ] **Step 3: Implement `src/lib/type-effectiveness.ts`**

```ts
// src/lib/type-effectiveness.ts
import { ALL_TYPES, type TypeName } from './types';

// chart[attacker][defender] = multiplier
// 0 = immune, 0.5 = resist, 1 = neutral, 2 = super effective
const chart: Record<TypeName, Partial<Record<TypeName, number>>> = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

export type Matchups = {
  weakTo: TypeName[];        // total multiplier > 1
  resists: TypeName[];       // total multiplier < 1 and > 0
  immune: TypeName[];        // total multiplier = 0
  strongAgainst: TypeName[]; // attacker types this pokemon's primary STAB hits >1
};

export function getMatchups(defenderTypes: TypeName[]): Matchups {
  const weakTo: TypeName[] = [];
  const resists: TypeName[] = [];
  const immune: TypeName[] = [];

  for (const attacker of ALL_TYPES) {
    let mult = 1;
    for (const defender of defenderTypes) {
      const m = chart[attacker]?.[defender] ?? 1;
      mult *= m;
    }
    if (mult === 0) immune.push(attacker);
    else if (mult > 1) weakTo.push(attacker);
    else if (mult < 1) resists.push(attacker);
  }

  // strongAgainst: types this pokemon's first STAB hits > 1
  const stabType = defenderTypes[0];
  const strongAgainst: TypeName[] = [];
  for (const def of ALL_TYPES) {
    if ((chart[stabType]?.[def] ?? 1) > 1) strongAgainst.push(def);
  }

  return { weakTo, resists, immune, strongAgainst };
}
```

- [ ] **Step 4: Run tests — expect pass**

```bash
npm run test -- type-effectiveness
```

Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/type-effectiveness.ts src/lib/type-effectiveness.test.ts
git commit -m "Add type-effectiveness library"
```

---

## Task 6: Zustand store (TDD)

**Files:**
- Create: `src/store/useDexStore.test.ts`
- Modify: `src/store/useDexStore.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/store/useDexStore.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { useDexStore } from './useDexStore';

describe('useDexStore', () => {
  beforeEach(() => {
    useDexStore.setState({
      selectedId: 1,
      viewMode: '3d',
      isAnimating: true,
      isAutoRotating: false,
      compareTargetId: null,
      favs: new Set<number>(),
    });
  });

  it('select changes selectedId', () => {
    useDexStore.getState().select(4);
    expect(useDexStore.getState().selectedId).toBe(4);
  });

  it('setViewMode changes viewMode', () => {
    useDexStore.getState().setViewMode('shiny');
    expect(useDexStore.getState().viewMode).toBe('shiny');
  });

  it('toggleFav adds and removes', () => {
    useDexStore.getState().toggleFav(7);
    expect(useDexStore.getState().favs.has(7)).toBe(true);
    useDexStore.getState().toggleFav(7);
    expect(useDexStore.getState().favs.has(7)).toBe(false);
  });

  it('toggleAutoRotate flips boolean', () => {
    expect(useDexStore.getState().isAutoRotating).toBe(false);
    useDexStore.getState().toggleAutoRotate();
    expect(useDexStore.getState().isAutoRotating).toBe(true);
  });
});
```

- [ ] **Step 2: Run test — expect failure**

```bash
npm run test -- useDexStore
```

- [ ] **Step 3: Implement `src/store/useDexStore.ts`**

```ts
// src/store/useDexStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ViewMode } from '../lib/types';

type DexState = {
  selectedId: number;
  viewMode: ViewMode;
  isAnimating: boolean;
  isAutoRotating: boolean;
  compareTargetId: number | null;
  favs: Set<number>;
};

type DexActions = {
  select: (id: number) => void;
  setViewMode: (m: ViewMode) => void;
  toggleAnimating: () => void;
  toggleAutoRotate: () => void;
  resetView: () => void;
  setCompareTarget: (id: number | null) => void;
  toggleFav: (id: number) => void;
};

const INITIAL: DexState = {
  selectedId: 1,
  viewMode: '3d',
  isAnimating: true,
  isAutoRotating: false,
  compareTargetId: null,
  favs: new Set<number>(),
};

export const useDexStore = create<DexState & DexActions>()(
  persist(
    (set) => ({
      ...INITIAL,
      select: (id) => set({ selectedId: id }),
      setViewMode: (m) => set({ viewMode: m }),
      toggleAnimating: () => set((s) => ({ isAnimating: !s.isAnimating })),
      toggleAutoRotate: () => set((s) => ({ isAutoRotating: !s.isAutoRotating })),
      resetView: () => set({ isAutoRotating: false }),
      setCompareTarget: (id) => set({ compareTargetId: id }),
      toggleFav: (id) =>
        set((s) => {
          const next = new Set(s.favs);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return { favs: next };
        }),
    }),
    {
      name: 'pokedex-studio',
      storage: createJSONStorage(() => localStorage, {
        reviver: (key, value) =>
          key === 'favs' && Array.isArray(value) ? new Set(value) : value,
        replacer: (_key, value) =>
          value instanceof Set ? Array.from(value) : value,
      }),
      partialize: (s) => ({ favs: s.favs }), // only persist favs
    }
  )
);
```

- [ ] **Step 4: Run tests — expect pass**

```bash
npm run test -- useDexStore
```

- [ ] **Step 5: Commit**

```bash
git add src/store/useDexStore.ts src/store/useDexStore.test.ts
git commit -m "Add Zustand store with persisted favs"
```

---

## Task 7: Audio library

**Files:**
- Create: `src/lib/audio.ts`

- [ ] **Step 1: Implement**

```ts
// src/lib/audio.ts

let audio: HTMLAudioElement | null = null;

export function playCry(url: string, volume = 0.5): void {
  if (typeof window === 'undefined') return;
  if (!audio) audio = new Audio();
  audio.pause();
  audio.src = url;
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(() => {
    /* user-gesture-required errors silently swallowed */
  });
}

export function stopCry(): void {
  audio?.pause();
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/audio.ts
git commit -m "Add cry-audio library"
```

---

## Task 8: Pokemon fixtures (hand-written overrides)

**Files:**
- Create: `src/data/pokemon.fixtures.ts`

- [ ] **Step 1: Implement**

```ts
// src/data/pokemon.fixtures.ts
// Per-pokemon hand-written fields that PokeAPI doesn't provide.
import type { Rarity } from '../lib/types';

export const FIXTURES: Record<number, { funFact: string; rarity: Rarity }> = {
  1: {
    funFact: 'Can survive days without eating thanks to photosynthesis on its back.',
    rarity: 'uncommon',
  },
  4: {
    funFact: "The flame on its tail dims when it's unwell — and goes out only when it dies.",
    rarity: 'uncommon',
  },
  7: {
    funFact: 'When it retracts into its shell, it can spray foamy water from holes in the back.',
    rarity: 'uncommon',
  },
};
```

- [ ] **Step 2: Commit**

```bash
git add src/data/pokemon.fixtures.ts
git commit -m "Add hand-written pokemon fixtures"
```

---

## Task 9: Build-time fetch script

**Files:**
- Create: `scripts/fetch-pokemon.ts`

- [ ] **Step 1: Implement**

```ts
// scripts/fetch-pokemon.ts
// Run with: npm run fetch-pokemon
// Pulls PokeAPI data for the IDs below and writes src/data/pokemon.json.

import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { FIXTURES } from '../src/data/pokemon.fixtures';
import type { Pokemon, TypeName, Move } from '../src/lib/types';

const POKEMON_IDS = [1, 4, 7];

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json() as Promise<T>;
}

type PokeApiPokemon = {
  id: number;
  name: string;
  height: number; // decimeters
  weight: number; // hectograms
  types: { type: { name: TypeName } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  cries: { latest: string; legacy: string };
  moves: { move: { name: string; url: string } }[];
};

type PokeApiSpecies = {
  genera: { genus: string; language: { name: string } }[];
  flavor_text_entries: {
    flavor_text: string;
    language: { name: string };
    version: { name: string };
  }[];
  habitat: { name: string } | null;
  evolution_chain: { url: string };
};

type PokeApiEvolutionChain = {
  chain: PokeApiEvolutionNode;
};
type PokeApiEvolutionNode = {
  species: { name: string; url: string };
  evolves_to: PokeApiEvolutionNode[];
  evolution_details: { min_level: number | null; trigger: { name: string } }[];
};

type PokeApiMove = {
  name: string;
  type: { name: TypeName };
  power: number | null;
  pp: number;
};

function buildNumber(id: number): string {
  return 'N° ' + String(id).padStart(3, '0');
}

function speciesName(s: PokeApiSpecies): string {
  const en = s.genera.find((g) => g.language.name === 'en');
  return en?.genus ?? 'Pokémon';
}

function dexEntry(s: PokeApiSpecies): string {
  // Prefer Red/Blue English entry; fall back to first English entry.
  const en = s.flavor_text_entries.filter((e) => e.language.name === 'en');
  const preferred = en.find((e) => ['red', 'blue', 'red-blue'].includes(e.version.name));
  const text = (preferred ?? en[0])?.flavor_text ?? '';
  return text.replace(/[\f\n\r\t\v]+/g, ' ').trim();
}

async function evolutionList(s: PokeApiSpecies): Promise<Pokemon['evolution']> {
  const chain = await getJson<PokeApiEvolutionChain>(s.evolution_chain.url);
  const out: Pokemon['evolution'] = [];
  let node: PokeApiEvolutionNode | undefined = chain.chain;
  let level = 0;
  while (node) {
    const idMatch = node.species.url.match(/\/pokemon-species\/(\d+)\//);
    const sid = idMatch ? Number(idMatch[1]) : 0;
    const trigger =
      level === 0
        ? undefined
        : node.evolution_details[0]?.min_level
          ? `Lv ${node.evolution_details[0].min_level}`
          : node.evolution_details[0]?.trigger?.name;
    out.push({
      id: sid,
      name: capitalize(node.species.name),
      trigger,
    });
    node = node.evolves_to[0];
    level++;
  }
  return out;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

async function signatureMoves(p: PokeApiPokemon): Promise<Move[]> {
  // Pick 4 moves: prefer Bulbasaur/Charmander/Squirtle's iconic moves.
  // Strategy: take the first 4 distinct moves from PokeAPI list and fetch their details.
  const sample = p.moves.slice(0, 4);
  const detailed = await Promise.all(
    sample.map((m) => getJson<PokeApiMove>(m.move.url))
  );
  return detailed.map((m) => ({
    name: m.name.replace(/-/g, ' '),
    type: m.type.name,
    power: m.power,
    pp: m.pp,
  }));
}

function pickStats(p: PokeApiPokemon) {
  const map: Record<string, number> = {};
  for (const s of p.stats) map[s.stat.name] = s.base_stat;
  return {
    hp: map['hp'] ?? 0,
    atk: map['attack'] ?? 0,
    def: map['defense'] ?? 0,
    spa: map['special-attack'] ?? 0,
    spd: map['special-defense'] ?? 0,
    spe: map['speed'] ?? 0,
  };
}

async function fetchOne(id: number): Promise<Pokemon> {
  const p = await getJson<PokeApiPokemon>(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const s = await getJson<PokeApiSpecies>(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const fx = FIXTURES[id];
  const padded = String(id).padStart(3, '0');

  return {
    id,
    name: capitalize(p.name),
    species: speciesName(s),
    number: buildNumber(id),
    types: p.types.map((t) => t.type.name),
    height: p.height / 10,
    weight: p.weight / 10,
    habitat: s.habitat?.name ?? 'unknown',
    rarity: fx?.rarity ?? 'common',
    stats: pickStats(p),
    dexEntry: dexEntry(s),
    funFact: fx?.funFact,
    evolution: await evolutionList(s),
    signatureMoves: await signatureMoves(p),
    cryUrl: `/cries/${padded}.ogg`,
    spriteUrl: p.sprites.front_default,
    shinySpriteUrl: p.sprites.front_shiny,
    modelUrl: `/models/${p.name}.glb`,
  };
}

async function main(): Promise<void> {
  console.log('Fetching pokemon:', POKEMON_IDS.join(', '));
  const data: Pokemon[] = [];
  for (const id of POKEMON_IDS) {
    console.log(`  · ${id}`);
    data.push(await fetchOne(id));
  }
  const out = resolve('src/data/pokemon.json');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(data, null, 2), 'utf-8');
  console.log('Wrote', out);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
```

- [ ] **Step 2: Run the fetch**

```bash
npm run fetch-pokemon
```

Expected: console shows three IDs and "Wrote src/data/pokemon.json". Inspect the JSON — should contain 3 entries with all fields populated.

- [ ] **Step 3: Commit**

```bash
git add scripts/fetch-pokemon.ts src/data/pokemon.json
git commit -m "Add PokeAPI fetch script and generated data"
```

---

## Task 10: Source GLB models, sprites, cries, and habitat SVG

**Files:**
- Add: `public/models/bulbasaur.glb`, `public/models/charmander.glb`, `public/models/squirtle.glb`
- Add: `public/cries/001.ogg`, `public/cries/004.ogg`, `public/cries/007.ogg`
- Add: `public/habitats/kanto-grassland.svg`
- Modify: `README.md` (add asset attribution section)

- [ ] **Step 1: Source GLB models**

For each of Bulbasaur / Charmander / Squirtle, download a Creative Commons (CC-BY or CC0) GLB model from Sketchfab. Recommended search queries:
- `site:sketchfab.com bulbasaur low poly cc`
- `site:sketchfab.com charmander cc-by`
- `site:sketchfab.com squirtle low poly`

Acceptance criteria for each model:
- License: CC-BY or CC0 (not CC-BY-NC unless willing to non-commercial)
- File size ≤ 5 MB
- Has at least one animation track OR static T-pose (we add idle motion in code)
- Triangle count < 30k

Save as: `public/models/bulbasaur.glb`, `public/models/charmander.glb`, `public/models/squirtle.glb`.

If Sketchfab provides GLTF + .bin + textures, use https://gltf.report/ to convert to a single packed GLB.

- [ ] **Step 2: Source cries**

Download three .ogg files from `https://play.pokemonshowdown.com/audio/cries/`:
- `bulbasaur.ogg` → `public/cries/001.ogg`
- `charmander.ogg` → `public/cries/004.ogg`
- `squirtle.ogg` → `public/cries/007.ogg`

```bash
mkdir -p public/cries
curl -sL "https://play.pokemonshowdown.com/audio/cries/bulbasaur.ogg" -o public/cries/001.ogg
curl -sL "https://play.pokemonshowdown.com/audio/cries/charmander.ogg" -o public/cries/004.ogg
curl -sL "https://play.pokemonshowdown.com/audio/cries/squirtle.ogg" -o public/cries/007.ogg
```

- [ ] **Step 3: Create habitat SVG**

Create `public/habitats/kanto-grassland.svg` as a watercolor-feel sketch of a small landscape. Use this as a starting point — it's intentionally rough; refine later:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80" width="200" height="80">
  <defs>
    <filter id="watercolor" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3"/>
      <feDisplacementMap in="SourceGraphic" scale="3"/>
    </filter>
    <radialGradient id="sky" cx="30%" cy="40%" r="80%">
      <stop offset="0%" stop-color="#a8c8e4"/>
      <stop offset="100%" stop-color="#e8efd6"/>
    </radialGradient>
  </defs>
  <rect width="200" height="80" fill="url(#sky)"/>
  <g filter="url(#watercolor)">
    <path d="M0 60 Q 40 50, 80 56 T 200 58 L 200 80 L 0 80 Z" fill="#a5c47a" opacity="0.85"/>
    <ellipse cx="50" cy="62" rx="14" ry="6" fill="#7a8c5c" opacity="0.6"/>
    <ellipse cx="120" cy="60" rx="20" ry="8" fill="#7a8c5c" opacity="0.55"/>
    <ellipse cx="170" cy="58" rx="12" ry="5" fill="#7a8c5c" opacity="0.5"/>
    <circle cx="40" cy="48" r="6" fill="#a5c47a"/>
    <circle cx="44" cy="44" r="5" fill="#7a8c5c"/>
    <rect x="42" y="48" width="2" height="6" fill="#5a4a2a"/>
  </g>
</svg>
```

- [ ] **Step 4: Add attribution to README**

Create / append `README.md`:

```markdown
# Pokédex Studio

A naturalist-notebook 3D Pokédex showcase. See `docs/superpowers/specs/2026-05-10-pokedex-design.md`.

## Asset attributions

3D models from Sketchfab community contributors (CC-BY):
- Bulbasaur — [author / URL]
- Charmander — [author / URL]
- Squirtle — [author / URL]

Pokémon cry audio sourced from Pokémon Showdown
(https://play.pokemonshowdown.com — used in Pokémon community projects).

Pokémon names, species, sprites, and biological data © Nintendo / Game Freak / The Pokémon Company.
This project is a non-commercial fan study; all marks belong to their owners.
```

Replace `[author / URL]` with the actual Sketchfab attribution after sourcing.

- [ ] **Step 5: Verify**

```bash
ls -la public/models public/cries public/habitats
```

Expected: 3 GLBs, 3 OGGs, 1 SVG.

- [ ] **Step 6: Commit**

```bash
git add public/models public/cries public/habitats README.md
git commit -m "Add 3D models, cry audio, habitat SVG, attributions"
```

---

## Task 11: ModelViewer (R3F)

**Files:**
- Modify: `src/components/stage/ModelViewer.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/stage/ModelViewer.tsx
import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows } from '@react-three/drei';
import type { Group, Mesh } from 'three';
import { useDexStore } from '../../store/useDexStore';
import type { Pokemon } from '../../lib/types';

useGLTF.preload('/models/bulbasaur.glb');
useGLTF.preload('/models/charmander.glb');
useGLTF.preload('/models/squirtle.glb');

function PokemonModel({ url, shiny }: { url: string; shiny: boolean }) {
  const ref = useRef<Group>(null!);
  const { scene } = useGLTF(url);
  const isAnimating = useDexStore((s) => s.isAnimating);

  useFrame((state) => {
    if (!ref.current) return;
    if (isAnimating) {
      const t = state.clock.elapsedTime;
      ref.current.position.y = Math.sin(t * 1.2) * 0.05;
      ref.current.rotation.y = Math.sin(t * 0.5) * 0.05;
    }
  });

  // Shiny: hue-rotate via material override
  if (shiny) {
    scene.traverse((child) => {
      const mesh = child as Mesh;
      if (mesh.isMesh && mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if ('color' in m && (m as { color: { offsetHSL: (h: number, s: number, l: number) => void } }).color) {
            (m as { color: { offsetHSL: (h: number, s: number, l: number) => void } }).color.offsetHSL(0.5, 0, 0.05);
          }
        }
      }
    });
  }

  return <primitive ref={ref} object={scene} dispose={null} />;
}

export function ModelViewer({ pokemon, shiny = false }: { pokemon: Pokemon; shiny?: boolean }) {
  const isAutoRotating = useDexStore((s) => s.isAutoRotating);

  return (
    <Canvas
      camera={{ position: [0, 1, 3.2], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={0.9} castShadow />
      <Suspense fallback={null}>
        <PokemonModel url={pokemon.modelUrl} shiny={shiny} />
        <ContactShadows position={[0, -0.6, 0]} opacity={0.35} scale={6} blur={2.5} far={2} />
        <Environment preset="park" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        autoRotate={isAutoRotating}
        autoRotateSpeed={1.5}
        minDistance={1.8}
        maxDistance={6}
        target={[0, 0.6, 0]}
      />
    </Canvas>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/stage/ModelViewer.tsx
git commit -m "Add ModelViewer with R3F + drei"
```

---

## Task 12: SpriteStage (2D in DOM)

**Files:**
- Modify: `src/components/stage/SpriteStage.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/stage/SpriteStage.tsx
import { useDexStore } from '../../store/useDexStore';
import type { Pokemon } from '../../lib/types';

export function SpriteStage({ pokemon, shiny = false }: { pokemon: Pokemon; shiny?: boolean }) {
  const isAnimating = useDexStore((s) => s.isAnimating);
  const url = shiny ? pokemon.shinySpriteUrl : pokemon.spriteUrl;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 75%, var(--sage-tint) 0%, transparent 65%)',
        }}
      />
      <img
        src={url}
        alt={pokemon.name}
        className="relative drop-shadow-md"
        style={{
          width: 'min(60%, 320px)',
          imageRendering: 'pixelated',
          animation: isAnimating ? 'spritefloat 3s ease-in-out infinite' : 'none',
        }}
      />
      <style>{`
        @keyframes spritefloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/stage/SpriteStage.tsx
git commit -m "Add SpriteStage 2D component"
```

---

## Task 13: TipNote, ViewModeToggle, ActionBar

**Files:**
- Modify: `src/components/stage/TipNote.tsx`, `src/components/stage/ViewModeToggle.tsx`, `src/components/stage/ActionBar.tsx`

- [ ] **Step 1: TipNote**

```tsx
// src/components/stage/TipNote.tsx
export function TipNote() {
  return (
    <div className="note inline-block">
      Tip: Drag to rotate · Scroll to zoom · Click ♪ for cry
    </div>
  );
}
```

- [ ] **Step 2: ViewModeToggle**

```tsx
// src/components/stage/ViewModeToggle.tsx
import { useDexStore } from '../../store/useDexStore';
import type { ViewMode } from '../../lib/types';

const MODES: { value: ViewMode; label: string }[] = [
  { value: '3d', label: '3D' },
  { value: 'sprite', label: 'Sprite' },
  { value: 'shiny', label: 'Shiny' },
];

export function ViewModeToggle() {
  const viewMode = useDexStore((s) => s.viewMode);
  const setViewMode = useDexStore((s) => s.setViewMode);

  return (
    <div className="card px-3 py-2 text-[10px]">
      <div className="label mb-1">View Mode</div>
      <div className="flex gap-1">
        {MODES.map((m) => (
          <button
            key={m.value}
            onClick={() => setViewMode(m.value)}
            className={`px-3 py-1 rounded text-[11px] border transition-colors ${
              viewMode === m.value
                ? 'border-sage-soft bg-sage-tint text-ink'
                : 'border-rule text-ink-muted hover:text-ink hover:border-sage-soft'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: ActionBar**

```tsx
// src/components/stage/ActionBar.tsx
import { useDexStore } from '../../store/useDexStore';
import { playCry } from '../../lib/audio';
import type { Pokemon } from '../../lib/types';

export function ActionBar({ pokemon }: { pokemon: Pokemon }) {
  const isAutoRotating = useDexStore((s) => s.isAutoRotating);
  const isAnimating = useDexStore((s) => s.isAnimating);
  const toggleAutoRotate = useDexStore((s) => s.toggleAutoRotate);
  const toggleAnimating = useDexStore((s) => s.toggleAnimating);
  const resetView = useDexStore((s) => s.resetView);

  return (
    <div className="flex justify-between items-center text-xs border-t border-rule pt-3 mt-3">
      <div className="flex gap-4 text-ink-muted">
        <button
          onClick={toggleAutoRotate}
          className={`hover:text-ink transition-colors ${isAutoRotating ? 'text-sage' : ''}`}
        >
          ↻ Auto-rotate
        </button>
        <button
          onClick={toggleAnimating}
          className={`hover:text-ink transition-colors ${isAnimating ? 'text-sage' : ''}`}
        >
          ▶ Animate
        </button>
        <button
          onClick={() => playCry(pokemon.cryUrl)}
          className="hover:text-ink transition-colors"
        >
          ♪ Cry
        </button>
        <button onClick={resetView} className="hover:text-ink transition-colors">
          ⟲ Reset View
        </button>
      </div>
      <div className="flex gap-3 text-ink-muted opacity-50 cursor-not-allowed" title="Coming in Phase 2">
        <span>📷 Screenshot</span>
        <span>⤓ Export GLB</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/stage/TipNote.tsx src/components/stage/ViewModeToggle.tsx src/components/stage/ActionBar.tsx
git commit -m "Add TipNote, ViewModeToggle, ActionBar"
```

---

## Task 14: HeroStage composition

**Files:**
- Modify: `src/components/stage/HeroStage.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/stage/HeroStage.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useDexStore } from '../../store/useDexStore';
import { ModelViewer } from './ModelViewer';
import { SpriteStage } from './SpriteStage';
import { ViewModeToggle } from './ViewModeToggle';
import { TipNote } from './TipNote';
import { ActionBar } from './ActionBar';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

const TYPE_CHIP_BG: Record<string, string> = {
  grass: 'var(--type-grass)',
  poison: 'var(--type-poison)',
  fire: 'var(--type-fire)',
  water: 'var(--type-water)',
  flying: 'var(--type-flying)',
  bug: 'var(--type-bug)',
  electric: 'var(--type-electric)',
  ice: 'var(--type-ice)',
  fighting: 'var(--type-fighting)',
  ground: 'var(--type-ground)',
  psychic: 'var(--type-psychic)',
  rock: 'var(--type-rock)',
  ghost: 'var(--type-ghost)',
  dragon: 'var(--type-dragon)',
  dark: 'var(--type-dark)',
  steel: 'var(--type-steel)',
  fairy: 'var(--type-fairy)',
  normal: 'var(--type-normal)',
};

export function HeroStage() {
  const selectedId = useDexStore((s) => s.selectedId);
  const viewMode = useDexStore((s) => s.viewMode);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <section className="card p-5 flex flex-col min-h-[480px] relative overflow-hidden">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl">{pokemon.name}</h1>
          <p className="italic text-sm text-sage mt-1">
            {pokemon.species} · {pokemon.number}
          </p>
          <div className="flex gap-2 mt-2">
            {pokemon.types.map((t) => (
              <span
                key={t}
                className="chip"
                style={{ background: TYPE_CHIP_BG[t], opacity: 0.85 }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <ViewModeToggle />
      </div>

      <div className="mt-3">
        <TipNote />
      </div>

      <div
        className="flex-1 my-4"
        style={{
          minHeight: '320px',
          background:
            'radial-gradient(circle at 50% 75%, var(--sage-tint) 0%, transparent 65%)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${pokemon.id}-${viewMode}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="w-full h-full"
          >
            {viewMode === '3d' ? (
              <ModelViewer pokemon={pokemon} />
            ) : viewMode === 'shiny' ? (
              <ModelViewer pokemon={pokemon} shiny />
            ) : (
              <SpriteStage pokemon={pokemon} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <ActionBar pokemon={pokemon} />
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/stage/HeroStage.tsx
git commit -m "Add HeroStage composition with framer-motion transitions"
```

---

## Task 15: Header

**Files:**
- Modify: `src/components/shell/Header.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/shell/Header.tsx
export function Header() {
  return (
    <header className="px-6 py-4 border-b border-rule bg-card flex items-center justify-between">
      <div className="flex items-baseline gap-3">
        <span className="text-xl font-display italic font-semibold">Pokédex Studio</span>
        <span className="text-xs italic text-sage">
          Field studies of imaginary creatures ✦
        </span>
      </div>
      <nav className="flex items-center gap-5 text-[11px] tracking-[1.5px] uppercase text-ink-muted">
        <span className="hover:text-ink cursor-default">Gallery</span>
        <span className="hover:text-ink cursor-default">Library</span>
        <span className="hover:text-ink cursor-default">Notebook</span>
        <span className="hover:text-ink cursor-default">Settings</span>
        <span
          className="inline-block w-7 h-7 rounded-full ml-2"
          style={{ background: 'var(--sage-soft)' }}
        />
      </nav>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/shell/Header.tsx
git commit -m "Add Header"
```

---

## Task 16: Sidebar

**Files:**
- Modify: `src/components/shell/Sidebar.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/shell/Sidebar.tsx
import { useDexStore } from '../../store/useDexStore';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

const TYPES_PHASE_1 = ['grass','fire','water'] as const;
const TYPE_TINT: Record<string, string> = {
  grass: 'var(--type-grass)',
  fire: 'var(--type-fire)',
  water: 'var(--type-water)',
};

export function Sidebar() {
  const selectedId = useDexStore((s) => s.selectedId);
  const select = useDexStore((s) => s.select);
  const favs = useDexStore((s) => s.favs);

  return (
    <aside className="flex flex-col gap-4 min-h-0">
      <div className="card p-3">
        <div className="label mb-3">✦ Pokémon</div>
        <ul className="flex flex-col gap-1">
          {ALL.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => select(p.id)}
                className={`w-full text-left p-2 rounded transition-colors ${
                  selectedId === p.id
                    ? 'bg-sage-tint border border-sage-soft'
                    : 'hover:bg-paper border border-transparent'
                }`}
              >
                <div className="text-sm font-medium flex items-center gap-2">
                  {p.name}
                  {favs.has(p.id) && <span className="text-accent">♥</span>}
                </div>
                <div className="text-[10px] italic text-ink-muted">{p.species}</div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card p-3">
        <div className="label mb-3">✦ Filter by Type</div>
        <div className="flex flex-wrap gap-1.5">
          {TYPES_PHASE_1.map((t) => (
            <span
              key={t}
              className="chip"
              style={{ background: TYPE_TINT[t], opacity: 0.85 }}
            >
              {t}
            </span>
          ))}
          <span className="text-[10px] text-ink-muted self-center">+ 15 more</span>
        </div>
      </div>
    </aside>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/shell/Sidebar.tsx
git commit -m "Add Sidebar with pokemon list and type filter"
```

---

## Task 17: StatsBars

**Files:**
- Modify: `src/components/modules/StatsBars.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/StatsBars.tsx
import type { Stats } from '../../lib/types';

const STAT_LABELS: { key: keyof Stats; label: string; color: string }[] = [
  { key: 'hp',  label: 'HP',  color: '#d6738c' },
  { key: 'atk', label: 'ATK', color: '#ee9868' },
  { key: 'def', label: 'DEF', color: '#f4d88a' },
  { key: 'spa', label: 'SpA', color: '#7c9fd8' },
  { key: 'spd', label: 'SpD', color: '#a5c47a' },
  { key: 'spe', label: 'Spe', color: '#aa9ae8' },
];

export function StatsBars({ stats }: { stats: Stats }) {
  return (
    <div className="grid grid-cols-[28px_1fr_28px] gap-x-2 gap-y-1.5 text-[11px] mt-2">
      {STAT_LABELS.map((s) => {
        const v = stats[s.key];
        const pct = Math.min(100, (v / 200) * 100);
        return (
          <div key={s.key} className="contents">
            <span className="text-ink-muted">{s.label}</span>
            <span className="bg-rule rounded h-2 self-center overflow-hidden">
              <span
                className="block h-full rounded"
                style={{ width: `${pct}%`, background: s.color, opacity: 0.85 }}
              />
            </span>
            <span className="font-mono text-ink">{v}</span>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/StatsBars.tsx
git commit -m "Add StatsBars module"
```

---

## Task 18: TypeMatchup

**Files:**
- Modify: `src/components/modules/TypeMatchup.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/TypeMatchup.tsx
import { getMatchups } from '../../lib/type-effectiveness';
import type { TypeName } from '../../lib/types';

const TYPE_BG: Record<TypeName, string> = {
  normal: 'var(--type-normal)', fire: 'var(--type-fire)', water: 'var(--type-water)',
  electric: 'var(--type-electric)', grass: 'var(--type-grass)', ice: 'var(--type-ice)',
  fighting: 'var(--type-fighting)', poison: 'var(--type-poison)', ground: 'var(--type-ground)',
  flying: 'var(--type-flying)', psychic: 'var(--type-psychic)', bug: 'var(--type-bug)',
  rock: 'var(--type-rock)', ghost: 'var(--type-ghost)', dragon: 'var(--type-dragon)',
  dark: 'var(--type-dark)', steel: 'var(--type-steel)', fairy: 'var(--type-fairy)',
};

function Row({ label, types }: { label: string; types: TypeName[] }) {
  if (types.length === 0) return null;
  return (
    <div className="flex items-center gap-2 mt-1.5">
      <span className="label w-16 shrink-0">{label}</span>
      <div className="flex flex-wrap gap-1">
        {types.map((t) => (
          <span
            key={t}
            className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded"
            style={{ background: TYPE_BG[t], opacity: 0.8 }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TypeMatchup({ types }: { types: TypeName[] }) {
  const m = getMatchups(types);
  return (
    <div className="mt-3">
      <div className="label">Matchups</div>
      <Row label="Weak to" types={m.weakTo} />
      <Row label="Resists" types={m.resists} />
      <Row label="Immune"  types={m.immune} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/TypeMatchup.tsx
git commit -m "Add TypeMatchup module"
```

---

## Task 19: MovesList

**Files:**
- Modify: `src/components/modules/MovesList.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/MovesList.tsx
import type { Move } from '../../lib/types';

const TYPE_BG: Record<string, string> = {
  normal: 'var(--type-normal)', fire: 'var(--type-fire)', water: 'var(--type-water)',
  electric: 'var(--type-electric)', grass: 'var(--type-grass)', ice: 'var(--type-ice)',
  fighting: 'var(--type-fighting)', poison: 'var(--type-poison)', ground: 'var(--type-ground)',
  flying: 'var(--type-flying)', psychic: 'var(--type-psychic)', bug: 'var(--type-bug)',
  rock: 'var(--type-rock)', ghost: 'var(--type-ghost)', dragon: 'var(--type-dragon)',
  dark: 'var(--type-dark)', steel: 'var(--type-steel)', fairy: 'var(--type-fairy)',
};

export function MovesList({ moves }: { moves: Move[] }) {
  return (
    <div className="mt-3">
      <div className="label">Signature Moves</div>
      <div className="grid grid-cols-2 gap-1.5 mt-1.5">
        {moves.map((m) => (
          <div
            key={m.name}
            className="flex items-center justify-between text-[11px] px-2 py-1 rounded border border-rule bg-paper"
          >
            <span className="capitalize truncate mr-2">{m.name}</span>
            <span
              className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded"
              style={{ background: TYPE_BG[m.type], opacity: 0.8 }}
            >
              {m.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/MovesList.tsx
git commit -m "Add MovesList module"
```

---

## Task 20: PokemonDetails container

**Files:**
- Modify: `src/components/modules/PokemonDetails.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/PokemonDetails.tsx
import { useDexStore } from '../../store/useDexStore';
import { StatsBars } from './StatsBars';
import type { Pokemon } from '../../lib/types';

export function PokemonDetails({ pokemon }: { pokemon: Pokemon }) {
  const favs = useDexStore((s) => s.favs);
  const toggleFav = useDexStore((s) => s.toggleFav);
  const isFav = favs.has(pokemon.id);

  return (
    <div className="card p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="label">Pokémon Details</span>
        <button
          onClick={() => toggleFav(pokemon.id)}
          className={`transition-colors ${isFav ? 'text-accent' : 'text-ink-muted hover:text-accent'}`}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>
      </div>

      <h3 className="text-base">{pokemon.name}</h3>
      <p className="text-[11px] italic text-sage mb-2">
        {pokemon.funFact ? '' : 'A pocket monster'}
        {pokemon.species}
      </p>

      <dl className="text-[11px] text-ink leading-relaxed mt-2">
        <div className="flex justify-between"><dt className="text-ink-muted">Height</dt><dd>{pokemon.height} m</dd></div>
        <div className="flex justify-between"><dt className="text-ink-muted">Weight</dt><dd>{pokemon.weight} kg</dd></div>
        <div className="flex justify-between"><dt className="text-ink-muted">Habitat</dt><dd className="capitalize">{pokemon.habitat}</dd></div>
        <div className="flex justify-between"><dt className="text-ink-muted">Rarity</dt><dd className="capitalize">{pokemon.rarity}</dd></div>
      </dl>

      <StatsBars stats={pokemon.stats} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/PokemonDetails.tsx
git commit -m "Add PokemonDetails container with stats and fav"
```

---

## Task 21: FieldNotes container

**Files:**
- Modify: `src/components/modules/FieldNotes.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/FieldNotes.tsx
import { TypeMatchup } from './TypeMatchup';
import { MovesList } from './MovesList';
import type { Pokemon } from '../../lib/types';

export function FieldNotes({ pokemon }: { pokemon: Pokemon }) {
  return (
    <div className="card p-3">
      <div className="label mb-2">Field Notes</div>

      <p className="text-[12px] italic leading-relaxed text-ink">
        “{pokemon.dexEntry}”
      </p>

      {pokemon.funFact && (
        <div className="note mt-3">
          Fun fact: {pokemon.funFact} ✦
        </div>
      )}

      <TypeMatchup types={pokemon.types} />
      <MovesList moves={pokemon.signatureMoves} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/FieldNotes.tsx
git commit -m "Add FieldNotes container"
```

---

## Task 22: Habitat module

**Files:**
- Modify: `src/components/modules/Habitat.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/Habitat.tsx
import type { Pokemon } from '../../lib/types';

// Marker positions on the kanto-grassland.svg viewBox 0 0 200 80
const MARKERS: Record<number, { cx: number; cy: number; label: string }> = {
  1: { cx: 50,  cy: 62, label: 'Pallet meadows · Kanto' },
  4: { cx: 120, cy: 52, label: 'Mt. Moon foothills · Kanto' },
  7: { cx: 170, cy: 64, label: "Cerulean shore · Kanto" },
};

export function Habitat({ pokemon }: { pokemon: Pokemon }) {
  const m = MARKERS[pokemon.id];

  return (
    <div className="card p-3">
      <div className="label mb-2">Where It Lives</div>
      <div className="relative rounded overflow-hidden">
        <img src="/habitats/kanto-grassland.svg" alt="" className="w-full block" />
        {m && (
          <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full pointer-events-none">
            <circle cx={m.cx} cy={m.cy} r="3.2" fill="#d6738c" stroke="#fff" strokeWidth="0.6" />
            <circle cx={m.cx} cy={m.cy} r="6" fill="#d6738c" opacity="0.25" />
          </svg>
        )}
      </div>
      <p className="text-[10px] italic text-sage mt-2">{m?.label ?? pokemon.habitat}</p>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/Habitat.tsx
git commit -m "Add Habitat module with watercolor SVG"
```

---

## Task 23: Forms module

**Files:**
- Modify: `src/components/modules/Forms.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/Forms.tsx
import { useDexStore } from '../../store/useDexStore';
import type { Pokemon } from '../../lib/types';

export function Forms({ pokemon }: { pokemon: Pokemon }) {
  const setViewMode = useDexStore((s) => s.setViewMode);
  const viewMode = useDexStore((s) => s.viewMode);

  const tiles: { key: string; label: string; img?: string; active: boolean; onClick?: () => void; placeholder?: boolean }[] = [
    {
      key: 'default',
      label: 'Default',
      img: pokemon.spriteUrl,
      active: viewMode !== 'shiny',
      onClick: () => setViewMode('3d'),
    },
    {
      key: 'shiny',
      label: 'Shiny',
      img: pokemon.shinySpriteUrl,
      active: viewMode === 'shiny',
      onClick: () => setViewMode('shiny'),
    },
    { key: 'mega', label: 'Mega', placeholder: true, active: false },
    { key: 'variant', label: 'Variant', placeholder: true, active: false },
  ];

  return (
    <div className="card p-3">
      <div className="label mb-2">Forms</div>
      <div className="flex gap-2">
        {tiles.map((t) => (
          <button
            key={t.key}
            onClick={t.onClick}
            disabled={t.placeholder}
            className={`relative w-12 h-12 rounded border flex items-center justify-center transition-colors overflow-hidden ${
              t.active
                ? 'border-sage-soft bg-sage-tint'
                : 'border-rule bg-paper hover:border-sage-soft'
            } ${t.placeholder ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
            title={t.placeholder ? 'Coming in Phase 2' : t.label}
          >
            {t.img ? (
              <img src={t.img} alt={t.label} className="w-10 h-10" style={{ imageRendering: 'pixelated' }} />
            ) : (
              <span className="text-[10px] text-ink-muted">+</span>
            )}
          </button>
        ))}
      </div>
      <p className="text-[10px] italic text-ink-muted mt-2">Default · Shiny · Mega · Variant</p>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/Forms.tsx
git commit -m "Add Forms module"
```

---

## Task 24: Evolution module

**Files:**
- Modify: `src/components/modules/Evolution.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/Evolution.tsx
import { useDexStore } from '../../store/useDexStore';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

function spriteFor(id: number): string | null {
  const local = ALL.find((p) => p.id === id);
  if (local) return local.spriteUrl;
  // Fallback: official PokeAPI sprite CDN
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function Evolution({ pokemon }: { pokemon: Pokemon }) {
  const select = useDexStore((s) => s.select);
  const stages = pokemon.evolution;

  return (
    <div className="card p-3">
      <div className="label mb-2">Evolution Line</div>
      <div className="flex items-center justify-between gap-1">
        {stages.map((s, i) => (
          <div key={s.id} className="flex items-center gap-1 flex-1 last:flex-initial">
            <button
              onClick={() => ALL.find((p) => p.id === s.id) && select(s.id)}
              className={`flex-1 flex flex-col items-center p-1 rounded transition-colors ${
                s.id === pokemon.id ? 'bg-sage-tint' : 'hover:bg-paper'
              } ${ALL.find((p) => p.id === s.id) ? 'cursor-pointer' : 'cursor-default'}`}
              disabled={!ALL.find((p) => p.id === s.id)}
            >
              <img
                src={spriteFor(s.id) ?? ''}
                alt={s.name}
                className="w-10 h-10"
                style={{ imageRendering: 'pixelated' }}
              />
              <span className="text-[10px] mt-1">{s.name}</span>
            </button>
            {i < stages.length - 1 && stages[i + 1].trigger && (
              <span className="text-[9px] text-ink-muted whitespace-nowrap">
                {stages[i + 1].trigger} →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/Evolution.tsx
git commit -m "Add Evolution module"
```

---

## Task 25: Compare module

**Files:**
- Modify: `src/components/modules/Compare.tsx`

- [ ] **Step 1: Implement**

```tsx
// src/components/modules/Compare.tsx
import { useDexStore } from '../../store/useDexStore';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon, Stats } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

const STAT_KEYS: (keyof Stats)[] = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
const STAT_LABEL: Record<keyof Stats, string> = {
  hp: 'HP', atk: 'ATK', def: 'DEF', spa: 'SpA', spd: 'SpD', spe: 'Spe',
};

export function Compare({ pokemon }: { pokemon: Pokemon }) {
  const compareTargetId = useDexStore((s) => s.compareTargetId);
  const setCompareTarget = useDexStore((s) => s.setCompareTarget);
  const target = compareTargetId != null ? ALL.find((p) => p.id === compareTargetId) : null;
  const others = ALL.filter((p) => p.id !== pokemon.id);

  return (
    <div className="card p-3">
      <div className="label mb-2">Compare</div>
      <div className="flex items-center gap-2 text-[11px] mb-2">
        <span className="bg-sage-tint border border-sage-soft px-2 py-1 rounded">
          {pokemon.name}
        </span>
        <span className="text-[9px] text-ink-muted">vs</span>
        <select
          className="bg-paper border border-rule rounded px-2 py-1 text-[11px]"
          value={target?.id ?? ''}
          onChange={(e) => setCompareTarget(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">+ pick</option>
          {others.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {target && (
        <div className="grid grid-cols-[28px_1fr_1fr] gap-x-2 gap-y-1 text-[10px] mt-2">
          {STAT_KEYS.map((k) => {
            const a = pokemon.stats[k];
            const b = target.stats[k];
            const aWins = a > b;
            const bWins = b > a;
            return (
              <div key={k} className="contents">
                <span className="text-ink-muted">{STAT_LABEL[k]}</span>
                <span className={`text-right font-mono ${aWins ? 'text-sage font-semibold' : ''}`}>{a}</span>
                <span className={`text-right font-mono ${bWins ? 'text-sage font-semibold' : ''}`}>{b}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/modules/Compare.tsx
git commit -m "Add Compare module"
```

---

## Task 26: DetailsPanel and BottomStrip composition

**Files:**
- Modify: `src/components/shell/DetailsPanel.tsx`, `src/components/shell/BottomStrip.tsx`

- [ ] **Step 1: DetailsPanel**

```tsx
// src/components/shell/DetailsPanel.tsx
import { useDexStore } from '../../store/useDexStore';
import { PokemonDetails } from '../modules/PokemonDetails';
import { FieldNotes } from '../modules/FieldNotes';
import { Habitat } from '../modules/Habitat';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

export function DetailsPanel() {
  const selectedId = useDexStore((s) => s.selectedId);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <aside className="flex flex-col gap-4 min-h-0">
      <PokemonDetails pokemon={pokemon} />
      <FieldNotes pokemon={pokemon} />
      <Habitat pokemon={pokemon} />
    </aside>
  );
}
```

- [ ] **Step 2: BottomStrip**

```tsx
// src/components/shell/BottomStrip.tsx
import { useDexStore } from '../../store/useDexStore';
import { Forms } from '../modules/Forms';
import { Evolution } from '../modules/Evolution';
import { Compare } from '../modules/Compare';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

export function BottomStrip() {
  const selectedId = useDexStore((s) => s.selectedId);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <footer className="grid grid-cols-3 gap-4 p-4 pt-0">
      <Forms pokemon={pokemon} />
      <Evolution pokemon={pokemon} />
      <Compare pokemon={pokemon} />
    </footer>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/shell/DetailsPanel.tsx src/components/shell/BottomStrip.tsx
git commit -m "Add DetailsPanel and BottomStrip"
```

---

## Task 27: Wire everything in App.tsx

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Replace App.tsx**

```tsx
// src/App.tsx
import { Header } from './components/shell/Header';
import { Sidebar } from './components/shell/Sidebar';
import { DetailsPanel } from './components/shell/DetailsPanel';
import { BottomStrip } from './components/shell/BottomStrip';
import { HeroStage } from './components/stage/HeroStage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 grid grid-cols-[220px_1fr_300px] gap-4 p-4">
        <Sidebar />
        <HeroStage />
        <DetailsPanel />
      </main>
      <BottomStrip />
    </div>
  );
}
```

- [ ] **Step 2: Run dev server and walk the verification list**

```bash
npm run dev
```

Open the URL and verify (matches §9 of spec):

1. Default loads Bulbasaur in 3D
2. 3D model rotates with drag, zooms with scroll, idle floats
3. Sidebar click switches to Charmander → fade-out + up-from-below transition
4. ViewModeToggle: 3D / Sprite / Shiny all render
5. ActionBar: Auto-rotate spins; Animate toggles float; Cry plays audio; Reset View stops auto-rotate
6. Stats bars proportional; Type matchup correct (Bulbasaur weak to fire/ice/flying/psychic)
7. Forms tile clicks switch view mode
8. Evolution shows 3-stage chain with Lv triggers; clicking Bulbasaur tile in Charmander's chain (n/a) — for Bulbasaur, Ivysaur tile fallback sprite from CDN
9. Compare dropdown picks another pokemon, shows side-by-side stats
10. Habitat shows kanto SVG with marker

If any step fails, fix the offending component and re-verify.

- [ ] **Step 3: Run all tests + typecheck**

```bash
npm run test
npm run build
```

Expected: tests pass, build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "Wire app shell with full module set"
```

---

## Task 28: Final polish + delivery snapshot

**Files:**
- Modify: as needed during polish

- [ ] **Step 1: Visual sweep against spec §6**

Compare the running site against the design tokens / Cell Studio reference. Specifically verify:
- Cream paper background visible, paper texture multiplied subtly
- Cards have 1px rule borders + soft shadow, not hard
- Cormorant Garamond italic on headings (Pokémon name, Field Notes title etc.)
- Type chips are rounded pill shape, low-saturation
- Sticky note (Tip + Fun fact) has yellow background + amber left edge, not full border
- 3D stage has radial sage-tint glow on the floor
- Transitions feel spring-y, not linear

Fix anything that drifts. If a component looks off, fix it inline and commit a small "polish:" commit.

- [ ] **Step 2: Lighthouse check**

In Chrome DevTools → Lighthouse, run desktop audit on the dev URL.

```bash
# alternative: lighthouse CLI
npx lighthouse http://localhost:5173 --view --preset=desktop
```

Acceptance: Performance ≥ 85. If lower, common fixes: lazy-load Environment preset, remove unused R3F drei imports, ensure font CSS uses `display=swap`.

- [ ] **Step 3: Commit any polish**

```bash
git add -A
git commit -m "Polish pass: typography, transitions, stage glow"
```

- [ ] **Step 4: Hand-off note**

Run `npm run dev` and confirm everything in spec §9 passes. The app is ready for review.

---

## Self-Review Checklist (run after writing — already done)

- ✅ Spec §1 (goal): Tasks 27-28 produce running app meeting verification list
- ✅ Spec §2 (architecture): Folder shape matches; data flow correct (data → store → components)
- ✅ Spec §3 (data layer): Tasks 4 (types), 5 (matchups), 9 (fetch script), 10 (assets) cover it
- ✅ Spec §4 (state): Task 6 implements all fields including isAutoRotating and resetView
- ✅ Spec §5 (components): Every component listed in spec has a task
- ✅ Spec §6 (aesthetic): Task 2 establishes tokens; Task 28 polishes against spec
- ✅ Spec §7 (risks): GLB sourcing in Task 10; shiny via material hue-rotate in Task 11; habitat shared SVG in Tasks 10+22
- ✅ Spec §9 (verification): Task 27 walks every numbered item

Type consistency:
- `useDexStore` exports `select / setViewMode / toggleAnimating / toggleAutoRotate / resetView / setCompareTarget / toggleFav` — used consistently across components
- `Pokemon` type used identically everywhere
- Type chips reference `var(--type-{name})` consistently
