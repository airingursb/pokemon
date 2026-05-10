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
