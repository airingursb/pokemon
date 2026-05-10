import type { Pokemon } from '../../lib/types';

const MARKERS: Record<number, { cx: number; cy: number; label: string }> = {
  1: { cx: 50,  cy: 64, label: 'Pallet meadows · Kanto' },
  4: { cx: 120, cy: 50, label: 'Mt. Moon foothills · Kanto' },
  7: { cx: 158, cy: 70, label: 'Cerulean shore · Kanto' },
};

export function Habitat({ pokemon }: { pokemon: Pokemon }) {
  const m = MARKERS[pokemon.id];

  return (
    <div className="card p-3">
      <div className="label mb-2">Where It Lives</div>
      <div className="relative rounded overflow-hidden border border-rule">
        <img src="/habitats/kanto-grassland.svg" alt="" className="w-full block" />
        {m && (
          <svg
            viewBox="0 0 200 80"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <circle cx={m.cx} cy={m.cy} r="6" fill="#d6738c" opacity="0.25">
              <animate
                attributeName="r"
                values="6;9;6"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={m.cx}
              cy={m.cy}
              r="3.2"
              fill="#d6738c"
              stroke="#fff"
              strokeWidth="0.6"
            />
          </svg>
        )}
      </div>
      <p className="text-[10px] italic text-sage mt-2">
        {m?.label ?? pokemon.habitat}
      </p>
    </div>
  );
}
