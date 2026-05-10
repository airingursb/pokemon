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
      <div
        className="flex gap-3 text-ink-muted opacity-50 cursor-not-allowed"
        title="Coming in Phase 2"
      >
        <span>📷 Screenshot</span>
        <span>⤓ Export GLB</span>
      </div>
    </div>
  );
}
