import { useDexStore } from '../../store/useDexStore';
import { Forms } from '../modules/Forms';
import { Evolution } from '../modules/Evolution';
import { Compare } from '../modules/Compare';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

export function BottomStrip() {
  const selectedId = useDexStore((s) => s.selectedId);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <footer className="grid grid-cols-3 gap-4 p-4 pt-0">
      <Forms pokemon={pokemon} />
      <Evolution pokemon={pokemon} />
      <Compare pokemon={pokemon} />
    </footer>
  );
}
