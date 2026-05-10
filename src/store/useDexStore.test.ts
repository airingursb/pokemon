import { describe, it, expect, beforeEach } from 'vitest';
import { useDexStore } from './useDexStore';

describe('useDexStore', () => {
  beforeEach(() => {
    useDexStore.setState({
      selectedId: 1,
      viewMode: '3d',
      isAnimating: true,
      isAutoRotating: false,
      compareTargetId: null,
      favs: new Set<number>(),
    });
  });

  it('select changes selectedId', () => {
    useDexStore.getState().select(4);
    expect(useDexStore.getState().selectedId).toBe(4);
  });

  it('setViewMode changes viewMode', () => {
    useDexStore.getState().setViewMode('shiny');
    expect(useDexStore.getState().viewMode).toBe('shiny');
  });

  it('toggleFav adds and removes', () => {
    useDexStore.getState().toggleFav(7);
    expect(useDexStore.getState().favs.has(7)).toBe(true);
    useDexStore.getState().toggleFav(7);
    expect(useDexStore.getState().favs.has(7)).toBe(false);
  });

  it('toggleAutoRotate flips boolean', () => {
    expect(useDexStore.getState().isAutoRotating).toBe(false);
    useDexStore.getState().toggleAutoRotate();
    expect(useDexStore.getState().isAutoRotating).toBe(true);
  });
});
