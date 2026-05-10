export type TypeName =
  | 'normal' | 'fire' | 'water' | 'electric' | 'grass' | 'ice'
  | 'fighting' | 'poison' | 'ground' | 'flying' | 'psychic' | 'bug'
  | 'rock' | 'ghost' | 'dragon' | 'dark' | 'steel' | 'fairy';

export const ALL_TYPES: TypeName[] = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type ViewMode = '3d' | 'sprite' | 'shiny';

export type Stats = {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
};

export type Move = {
  name: string;
  type: TypeName;
  power: number | null;
  pp: number;
};

export type EvolutionStage = {
  id: number;
  name: string;
  trigger?: string;
};

export type Pokemon = {
  id: number;
  name: string;
  species: string;
  number: string;
  types: TypeName[];
  height: number;
  weight: number;
  habitat: string;
  rarity: Rarity;
  stats: Stats;
  dexEntry: string;
  funFact?: string;
  evolution: EvolutionStage[];
  signatureMoves: Move[];
  cryUrl: string;
  spriteUrl: string;
  shinySpriteUrl: string;
  modelUrl: string;
};
