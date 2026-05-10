import { useDexStore } from '../../store/useDexStore';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

function spriteFor(id: number): string {
  const local = ALL.find((p) => p.id === id);
  if (local) return local.spriteUrl;
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function Evolution({ pokemon }: { pokemon: Pokemon }) {
  const select = useDexStore((s) => s.select);
  const stages = pokemon.evolution;

  return (
    <div className="card p-3">
      <div className="label mb-2">Evolution Line</div>
      <div className="flex items-center justify-between gap-1">
        {stages.map((s, i) => {
          const inLocal = !!ALL.find((p) => p.id === s.id);
          return (
            <div key={s.id} className="flex items-center gap-1">
              <button
                onClick={() => inLocal && select(s.id)}
                disabled={!inLocal}
                className={`flex flex-col items-center p-1 rounded transition-colors ${
                  s.id === pokemon.id ? 'bg-sage-tint' : inLocal ? 'hover:bg-paper' : ''
                } ${inLocal ? 'cursor-pointer' : 'cursor-default opacity-70'}`}
              >
                <img
                  src={spriteFor(s.id)}
                  alt={s.name}
                  className="w-10 h-10"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span className="text-[10px] mt-0.5">{s.name}</span>
              </button>
              {i < stages.length - 1 && (
                <span className="text-[9px] text-ink-muted whitespace-nowrap">
                  {stages[i + 1].trigger ?? '→'}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
