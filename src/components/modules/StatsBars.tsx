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
    <div className="grid grid-cols-[28px_1fr_28px] gap-x-2 gap-y-1.5 text-[11px] mt-2 items-center">
      {STAT_LABELS.map((s) => {
        const v = stats[s.key];
        const pct = Math.min(100, (v / 200) * 100);
        return (
          <div key={s.key} className="contents">
            <span className="text-ink-muted">{s.label}</span>
            <span className="bg-rule rounded h-2 overflow-hidden">
              <span
                className="block h-full rounded"
                style={{ width: `${pct}%`, background: s.color, opacity: 0.85 }}
              />
            </span>
            <span className="font-mono text-ink text-right">{v}</span>
          </div>
        );
      })}
    </div>
  );
}
