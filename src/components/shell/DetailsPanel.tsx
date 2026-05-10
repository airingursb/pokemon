import { useDexStore } from '../../store/useDexStore';
import { PokemonDetails } from '../modules/PokemonDetails';
import { FieldNotes } from '../modules/FieldNotes';
import { Habitat } from '../modules/Habitat';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

export function DetailsPanel() {
  const selectedId = useDexStore((s) => s.selectedId);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <aside className="flex flex-col gap-4 min-h-0">
      <PokemonDetails pokemon={pokemon} />
      <FieldNotes pokemon={pokemon} />
      <Habitat pokemon={pokemon} />
    </aside>
  );
}
