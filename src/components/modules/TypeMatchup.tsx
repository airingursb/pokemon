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
    <div className="flex items-start gap-2 mt-1.5">
      <span className="label w-16 shrink-0 mt-0.5">{label}</span>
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
