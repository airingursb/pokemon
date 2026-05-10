// Run with: npm run fetch-pokemon
// Pulls PokeAPI data for the IDs below and writes src/data/pokemon.json.

import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { FIXTURES } from '../src/data/pokemon.fixtures';
import type { Pokemon, TypeName, Move } from '../src/lib/types';

const POKEMON_IDS = [1, 4, 7];

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json() as Promise<T>;
}

type PokeApiPokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: TypeName } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  moves: { move: { name: string; url: string } }[];
};

type PokeApiSpecies = {
  genera: { genus: string; language: { name: string } }[];
  flavor_text_entries: {
    flavor_text: string;
    language: { name: string };
    version: { name: string };
  }[];
  habitat: { name: string } | null;
  evolution_chain: { url: string };
};

type PokeApiEvolutionChain = {
  chain: PokeApiEvolutionNode;
};
type PokeApiEvolutionNode = {
  species: { name: string; url: string };
  evolves_to: PokeApiEvolutionNode[];
  evolution_details: { min_level: number | null; trigger: { name: string } }[];
};

type PokeApiMove = {
  name: string;
  type: { name: TypeName };
  power: number | null;
  pp: number;
};

function buildNumber(id: number): string {
  return 'N° ' + String(id).padStart(3, '0');
}

function speciesName(s: PokeApiSpecies): string {
  const en = s.genera.find((g) => g.language.name === 'en');
  return en?.genus ?? 'Pokémon';
}

function dexEntry(s: PokeApiSpecies): string {
  const en = s.flavor_text_entries.filter((e) => e.language.name === 'en');
  const preferred = en.find((e) => ['red', 'blue', 'red-blue'].includes(e.version.name));
  const text = (preferred ?? en[0])?.flavor_text ?? '';
  return text.replace(/[\f\n\r\t\v]+/g, ' ').trim();
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

async function evolutionList(s: PokeApiSpecies): Promise<Pokemon['evolution']> {
  const chain = await getJson<PokeApiEvolutionChain>(s.evolution_chain.url);
  const out: Pokemon['evolution'] = [];
  let node: PokeApiEvolutionNode | undefined = chain.chain;
  let level = 0;
  while (node) {
    const idMatch = node.species.url.match(/\/pokemon-species\/(\d+)\//);
    const sid = idMatch ? Number(idMatch[1]) : 0;
    const trigger =
      level === 0
        ? undefined
        : node.evolution_details[0]?.min_level
          ? `Lv ${node.evolution_details[0].min_level}`
          : node.evolution_details[0]?.trigger?.name;
    out.push({
      id: sid,
      name: capitalize(node.species.name),
      trigger,
    });
    node = node.evolves_to[0];
    level++;
  }
  return out;
}

async function signatureMoves(p: PokeApiPokemon, fxMoves?: Move[]): Promise<Move[]> {
  if (fxMoves) return fxMoves;
  const sample = p.moves.slice(0, 4);
  const detailed = await Promise.all(
    sample.map((m) => getJson<PokeApiMove>(m.move.url))
  );
  return detailed.map((m) => ({
    name: m.name.replace(/-/g, ' '),
    type: m.type.name,
    power: m.power,
    pp: m.pp,
  }));
}

function pickStats(p: PokeApiPokemon) {
  const map: Record<string, number> = {};
  for (const s of p.stats) map[s.stat.name] = s.base_stat;
  return {
    hp: map['hp'] ?? 0,
    atk: map['attack'] ?? 0,
    def: map['defense'] ?? 0,
    spa: map['special-attack'] ?? 0,
    spd: map['special-defense'] ?? 0,
    spe: map['speed'] ?? 0,
  };
}

async function fetchOne(id: number): Promise<Pokemon> {
  const p = await getJson<PokeApiPokemon>(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const s = await getJson<PokeApiSpecies>(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const fx = FIXTURES[id];
  const padded = String(id).padStart(3, '0');

  return {
    id,
    name: capitalize(p.name),
    species: speciesName(s),
    number: buildNumber(id),
    types: p.types.map((t) => t.type.name),
    height: p.height / 10,
    weight: p.weight / 10,
    habitat: s.habitat?.name ?? 'unknown',
    rarity: fx?.rarity ?? 'common',
    stats: pickStats(p),
    dexEntry: dexEntry(s),
    funFact: fx?.funFact,
    evolution: await evolutionList(s),
    signatureMoves: await signatureMoves(p, fx?.signatureMoves),
    cryUrl: `/cries/${padded}.mp3`,
    spriteUrl: p.sprites.front_default,
    shinySpriteUrl: p.sprites.front_shiny,
    modelUrl: `/models/${p.name.toLowerCase()}.glb`,
  };
}

async function main(): Promise<void> {
  console.log('Fetching pokemon:', POKEMON_IDS.join(', '));
  const data: Pokemon[] = [];
  for (const id of POKEMON_IDS) {
    console.log(`  · ${id}`);
    data.push(await fetchOne(id));
  }
  const out = resolve('src/data/pokemon.json');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(data, null, 2), 'utf-8');
  console.log('Wrote', out);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
