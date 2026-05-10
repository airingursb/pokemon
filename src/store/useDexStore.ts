import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ViewMode } from '../lib/types';

type DexState = {
  selectedId: number;
  viewMode: ViewMode;
  isAnimating: boolean;
  isAutoRotating: boolean;
  compareTargetId: number | null;
  favs: Set<number>;
};

type DexActions = {
  select: (id: number) => void;
  setViewMode: (m: ViewMode) => void;
  toggleAnimating: () => void;
  toggleAutoRotate: () => void;
  resetView: () => void;
  setCompareTarget: (id: number | null) => void;
  toggleFav: (id: number) => void;
};

const INITIAL: DexState = {
  selectedId: 1,
  viewMode: '3d',
  isAnimating: true,
  isAutoRotating: false,
  compareTargetId: null,
  favs: new Set<number>(),
};

export const useDexStore = create<DexState & DexActions>()(
  persist(
    (set) => ({
      ...INITIAL,
      select: (id) => set({ selectedId: id }),
      setViewMode: (m) => set({ viewMode: m }),
      toggleAnimating: () => set((s) => ({ isAnimating: !s.isAnimating })),
      toggleAutoRotate: () => set((s) => ({ isAutoRotating: !s.isAutoRotating })),
      resetView: () => set({ isAutoRotating: false }),
      setCompareTarget: (id) => set({ compareTargetId: id }),
      toggleFav: (id) =>
        set((s) => {
          const next = new Set(s.favs);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return { favs: next };
        }),
    }),
    {
      name: 'pokedex-studio',
      storage: createJSONStorage(() => localStorage, {
        reviver: (key, value) =>
          key === 'favs' && Array.isArray(value) ? new Set(value) : value,
        replacer: (_key, value) =>
          value instanceof Set ? Array.from(value) : value,
      }),
      partialize: (s) => ({ favs: s.favs }),
    }
  )
);
