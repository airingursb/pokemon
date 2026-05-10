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
  const target =
    compareTargetId != null ? ALL.find((p) => p.id === compareTargetId) : null;
  const others = ALL.filter((p) => p.id !== pokemon.id);

  return (
    <div className="card p-3">
      <div className="label mb-2">Compare</div>
      <div className="flex items-center gap-2 text-[11px] mb-2 flex-wrap">
        <span className="bg-sage-tint border border-sage-soft px-2 py-1 rounded">
          {pokemon.name}
        </span>
        <span className="text-[9px] text-ink-muted">vs</span>
        <select
          className="bg-paper border border-rule rounded px-2 py-1 text-[11px]"
          value={target?.id ?? ''}
          onChange={(e) =>
            setCompareTarget(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">+ pick</option>
          {others.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {target && (
        <div className="grid grid-cols-[28px_1fr_1fr] gap-x-2 gap-y-1 text-[10px] mt-2">
          <span></span>
          <span className="text-right text-[9px] uppercase tracking-wider text-ink-muted">
            {pokemon.name}
          </span>
          <span className="text-right text-[9px] uppercase tracking-wider text-ink-muted">
            {target.name}
          </span>
          {STAT_KEYS.map((k) => {
            const a = pokemon.stats[k];
            const b = target.stats[k];
            const aWins = a > b;
            const bWins = b > a;
            return (
              <div key={k} className="contents">
                <span className="text-ink-muted">{STAT_LABEL[k]}</span>
                <span
                  className={`text-right font-mono ${aWins ? 'text-sage font-semibold' : ''}`}
                >
                  {a}
                </span>
                <span
                  className={`text-right font-mono ${bWins ? 'text-sage font-semibold' : ''}`}
                >
                  {b}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
