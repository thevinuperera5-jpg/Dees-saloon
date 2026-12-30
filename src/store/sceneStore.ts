import { create } from "zustand";
import type { PerformanceTier, SceneId } from "@/types";

interface SceneState {
  activeScene: SceneId;
  previousScene: SceneId | null;
  isTransitioning: boolean;
  loadedScenes: SceneId[];
  performanceTier: PerformanceTier;
  setActiveScene: (scene: SceneId) => void;
  setTransitioning: (isTransitioning: boolean) => void;
  markSceneLoaded: (scene: SceneId) => void;
  setPerformanceTier: (tier: PerformanceTier) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  activeScene: "intro",
  previousScene: null,
  isTransitioning: false,
  loadedScenes: [],
  performanceTier: "high",
  setActiveScene: (scene) =>
    set((state) => ({
      previousScene: state.activeScene === scene ? state.previousScene : state.activeScene,
      activeScene: scene,
    })),
  setTransitioning: (isTransitioning) => set({ isTransitioning }),
  markSceneLoaded: (scene) =>
    set((state) => ({
      loadedScenes: state.loadedScenes.includes(scene)
        ? state.loadedScenes
        : [...state.loadedScenes, scene],
    })),
  setPerformanceTier: (performanceTier) => set({ performanceTier }),
}));
