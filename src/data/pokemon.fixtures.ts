import type { Move, Rarity } from '../lib/types';

export const FIXTURES: Record<
  number,
  { funFact: string; rarity: Rarity; signatureMoves: Move[] }
> = {
  1: {
    funFact: 'Can survive days without eating thanks to photosynthesis on its back.',
    rarity: 'uncommon',
    signatureMoves: [
      { name: 'vine whip',   type: 'grass',  power: 45,  pp: 25 },
      { name: 'razor leaf',  type: 'grass',  power: 55,  pp: 25 },
      { name: 'sleep powder',type: 'grass',  power: null, pp: 15 },
      { name: 'solar beam',  type: 'grass',  power: 120, pp: 10 },
    ],
  },
  4: {
    funFact: "The flame on its tail dims when it's unwell — and goes out only when it dies.",
    rarity: 'uncommon',
    signatureMoves: [
      { name: 'ember',        type: 'fire',   power: 40,  pp: 25 },
      { name: 'dragon rage',  type: 'dragon', power: null, pp: 10 },
      { name: 'flamethrower', type: 'fire',   power: 90,  pp: 15 },
      { name: 'slash',        type: 'normal', power: 70,  pp: 20 },
    ],
  },
  7: {
    funFact: 'When it retracts into its shell, it can spray foamy water from holes in the back.',
    rarity: 'uncommon',
    signatureMoves: [
      { name: 'water gun',  type: 'water',  power: 40,  pp: 25 },
      { name: 'bubble',     type: 'water',  power: 40,  pp: 30 },
      { name: 'withdraw',   type: 'water',  power: null, pp: 40 },
      { name: 'hydro pump', type: 'water',  power: 110, pp: 5  },
    ],
  },
};
