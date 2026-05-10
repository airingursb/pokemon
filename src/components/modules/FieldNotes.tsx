import { TypeMatchup } from './TypeMatchup';
import { MovesList } from './MovesList';
import type { Pokemon } from '../../lib/types';

export function FieldNotes({ pokemon }: { pokemon: Pokemon }) {
  return (
    <div className="card p-3">
      <div className="label mb-2">Field Notes</div>

      <p className="text-[12px] italic leading-relaxed text-ink">
        “{pokemon.dexEntry}”
      </p>

      {pokemon.funFact && (
        <div className="note mt-3">
          Fun fact: {pokemon.funFact} ✦
        </div>
      )}

      <TypeMatchup types={pokemon.types} />
      <MovesList moves={pokemon.signatureMoves} />
    </div>
  );
}
