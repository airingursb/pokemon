import { useDexStore } from '../../store/useDexStore';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

const TYPES_PHASE_1 = ['grass', 'fire', 'water'] as const;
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
                <div className="text-[10px] italic text-ink-muted">
                  {p.species}
                </div>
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
          <span className="text-[10px] text-ink-muted self-center">
            + 15 more
          </span>
        </div>
      </div>
    </aside>
  );
}
