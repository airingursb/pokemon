import { useDexStore } from '../../store/useDexStore';
import { StatsBars } from './StatsBars';
import type { Pokemon } from '../../lib/types';

export function PokemonDetails({ pokemon }: { pokemon: Pokemon }) {
  const favs = useDexStore((s) => s.favs);
  const toggleFav = useDexStore((s) => s.toggleFav);
  const isFav = favs.has(pokemon.id);

  return (
    <div className="card p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="label">Pokémon Details</span>
        <button
          onClick={() => toggleFav(pokemon.id)}
          className={`transition-colors ${
            isFav ? 'text-accent' : 'text-ink-muted hover:text-accent'
          }`}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>
      </div>

      <h3 className="text-base">{pokemon.name}</h3>
      <p className="text-[11px] italic text-sage mb-2">{pokemon.species}</p>

      <dl className="text-[11px] text-ink leading-relaxed mt-2">
        <div className="flex justify-between">
          <dt className="text-ink-muted">Height</dt><dd>{pokemon.height} m</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Weight</dt><dd>{pokemon.weight} kg</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Habitat</dt>
          <dd className="capitalize">{pokemon.habitat}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Rarity</dt>
          <dd className="capitalize">{pokemon.rarity}</dd>
        </div>
      </dl>

      <StatsBars stats={pokemon.stats} />
    </div>
  );
}
