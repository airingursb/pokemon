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
              className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0"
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
