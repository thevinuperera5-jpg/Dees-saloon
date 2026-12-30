import { beforeEach, describe, expect, it } from "vitest";
import { SCENE_ORDER, SCENES_METADATA } from "@/constants";
import { useSceneStore } from "@/store";

describe("sceneStore", () => {
  beforeEach(() => {
    useSceneStore.setState({
      activeScene: "intro",
      previousScene: null,
      isTransitioning: false,
      loadedScenes: [],
      performanceTier: "high",
    });
  });

  it("initializes with the Cosmic Entrance scene", () => {
    const state = useSceneStore.getState();
    expect(state.activeScene).toBe("intro");
    expect(state.previousScene).toBeNull();
  });

  it("tracks previousScene when transitioning to a new scene", () => {
    useSceneStore.getState().setActiveScene("solar-system");
    const state = useSceneStore.getState();
    expect(state.activeScene).toBe("solar-system");
    expect(state.previousScene).toBe("intro");
  });

  it("marks loaded scenes without duplicates", () => {
    const { markSceneLoaded } = useSceneStore.getState();
    markSceneLoaded("intro");
    markSceneLoaded("intro");
    markSceneLoaded("salon");
    expect(useSceneStore.getState().loadedScenes).toEqual(["intro", "salon"]);
  });

  it("defines metadata for all seven scenes in order", () => {
    expect(SCENE_ORDER).toHaveLength(7);
    for (const id of SCENE_ORDER) {
      expect(SCENES_METADATA[id]).toBeDefined();
      expect(SCENES_METADATA[id].id).toBe(id);
    }
  });
});
