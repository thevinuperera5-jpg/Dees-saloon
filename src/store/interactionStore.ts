import { create } from "zustand";

interface InteractionState {
  hoveredEntityId: string | null;
  selectedEntityId: string | null;
  isMenuOpen: boolean;
  reducedMotion: boolean;
  setHoveredEntity: (id: string | null) => void;
  setSelectedEntity: (id: string | null) => void;
  setMenuOpen: (isOpen: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useInteractionStore = create<InteractionState>((set) => ({
  hoveredEntityId: null,
  selectedEntityId: null,
  isMenuOpen: false,
  reducedMotion: false,
  setHoveredEntity: (hoveredEntityId) => set({ hoveredEntityId }),
  setSelectedEntity: (selectedEntityId) => set({ selectedEntityId }),
  setMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));
