import { motion, AnimatePresence } from 'framer-motion';
import { useDexStore } from '../../store/useDexStore';
import { ModelViewer } from './ModelViewer';
import { SpriteStage } from './SpriteStage';
import { ViewModeToggle } from './ViewModeToggle';
import { TipNote } from './TipNote';
import { ActionBar } from './ActionBar';
import pokemonData from '../../data/pokemon.json';
import type { Pokemon, TypeName } from '../../lib/types';

const ALL: Pokemon[] = pokemonData as Pokemon[];

const TYPE_BG: Record<TypeName, string> = {
  normal: 'var(--type-normal)', fire: 'var(--type-fire)', water: 'var(--type-water)',
  electric: 'var(--type-electric)', grass: 'var(--type-grass)', ice: 'var(--type-ice)',
  fighting: 'var(--type-fighting)', poison: 'var(--type-poison)', ground: 'var(--type-ground)',
  flying: 'var(--type-flying)', psychic: 'var(--type-psychic)', bug: 'var(--type-bug)',
  rock: 'var(--type-rock)', ghost: 'var(--type-ghost)', dragon: 'var(--type-dragon)',
  dark: 'var(--type-dark)', steel: 'var(--type-steel)', fairy: 'var(--type-fairy)',
};

export function HeroStage() {
  const selectedId = useDexStore((s) => s.selectedId);
  const viewMode = useDexStore((s) => s.viewMode);
  const pokemon = ALL.find((p) => p.id === selectedId)!;

  return (
    <section className="card p-5 flex flex-col min-h-[480px] relative overflow-hidden">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h1 className="text-3xl">{pokemon.name}</h1>
          <p className="italic text-sm text-sage mt-1">
            {pokemon.species} · {pokemon.number}
          </p>
          <div className="flex gap-2 mt-2">
            {pokemon.types.map((t) => (
              <span
                key={t}
                className="chip"
                style={{ background: TYPE_BG[t], opacity: 0.85 }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <ViewModeToggle />
      </div>

      <div className="mt-3">
        <TipNote />
      </div>

      <div
        className="flex-1 my-4 relative"
        style={{
          minHeight: '320px',
          background:
            'radial-gradient(circle at 50% 80%, var(--sage-tint) 0%, transparent 65%)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${pokemon.id}-${viewMode}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="absolute inset-0"
          >
            {viewMode === '3d' ? (
              <ModelViewer pokemon={pokemon} />
            ) : viewMode === 'shiny' ? (
              <ModelViewer pokemon={pokemon} shiny />
            ) : (
              <SpriteStage pokemon={pokemon} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <ActionBar pokemon={pokemon} />
    </section>
  );
}
