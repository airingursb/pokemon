import { useDexStore } from '../../store/useDexStore';
import type { Pokemon } from '../../lib/types';

export function SpriteStage({
  pokemon,
  shiny = false,
}: {
  pokemon: Pokemon;
  shiny?: boolean;
}) {
  const isAnimating = useDexStore((s) => s.isAnimating);
  const url = shiny ? pokemon.shinySpriteUrl : pokemon.spriteUrl;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 78%, var(--sage-tint) 0%, transparent 60%)',
        }}
      />
      <img
        src={url}
        alt={pokemon.name}
        className="relative drop-shadow-md"
        style={{
          width: 'min(60%, 280px)',
          imageRendering: 'pixelated',
          animation: isAnimating ? 'spritefloat 3s ease-in-out infinite' : 'none',
        }}
      />
      <style>{`
        @keyframes spritefloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
