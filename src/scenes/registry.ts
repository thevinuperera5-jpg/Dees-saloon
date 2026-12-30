import type { ComponentType } from "react";
import { lazy } from "react";
import type { SceneId } from "@/types";

export type LazySceneComponent = React.LazyExoticComponent<ComponentType>;

/**
 * Centralized lazy-loading scene registry.
 * Each of the seven scenes is independently maintainable and loaded on demand.
 * Scene modules will be registered here as they are built in Milestones 03–09.
 */
export const SCENE_REGISTRY: Partial<Record<SceneId, LazySceneComponent>> = {};

export function registerLazyScene(
  loader: () => Promise<{ default: ComponentType }>
): LazySceneComponent {
  return lazy(loader);
}
