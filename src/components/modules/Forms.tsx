import { useDexStore } from '../../store/useDexStore';
import type { Pokemon } from '../../lib/types';

export function Forms({ pokemon }: { pokemon: Pokemon }) {
  const setViewMode = useDexStore((s) => s.setViewMode);
  const viewMode = useDexStore((s) => s.viewMode);

  type Tile = {
    key: string;
    label: string;
    img?: string;
    active: boolean;
    onClick?: () => void;
    placeholder?: boolean;
  };

  const tiles: Tile[] = [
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
              <img
                src={t.img}
                alt={t.label}
                className="w-10 h-10"
                style={{ imageRendering: 'pixelated' }}
              />
            ) : (
              <span className="text-[10px] text-ink-muted">+</span>
            )}
          </button>
        ))}
      </div>
      <p className="text-[10px] italic text-ink-muted mt-2">
        Default · Shiny · Mega · Variant
      </p>
    </div>
  );
}
