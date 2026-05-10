import { describe, it, expect } from 'vitest';
import { getMatchups } from './type-effectiveness';

describe('getMatchups', () => {
  it('grass alone — weak to fire/ice/poison/flying/bug, resists water/grass/electric/ground', () => {
    const m = getMatchups(['grass']);
    expect(m.weakTo.sort()).toEqual(['bug', 'fire', 'flying', 'ice', 'poison'].sort());
    expect(m.resists.sort()).toEqual(['electric', 'grass', 'ground', 'water'].sort());
    expect(m.immune).toEqual([]);
    expect(m.strongAgainst.sort()).toEqual(['ground', 'rock', 'water'].sort());
  });

  it('grass+poison (Bulbasaur) — weak to fire/ice/flying/psychic; resists water/grass/fighting/fairy', () => {
    const m = getMatchups(['grass', 'poison']);
    expect(m.weakTo).toContain('fire');
    expect(m.weakTo).toContain('ice');
    expect(m.weakTo).toContain('flying');
    expect(m.weakTo).toContain('psychic');
    expect(m.resists).toContain('water');
    expect(m.resists).toContain('grass');
    expect(m.resists).toContain('fighting');
    expect(m.resists).toContain('fairy');
  });

  it('ghost+dark — immune to fighting, normal, psychic', () => {
    const m = getMatchups(['ghost', 'dark']);
    expect(m.immune.sort()).toEqual(['fighting', 'normal', 'psychic'].sort());
  });
});
