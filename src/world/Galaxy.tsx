"use client";

import type { ReactNode } from "react";

interface GalaxyProps {
  children?: ReactNode;
}

/**
 * Root 3D world container.
 * Hosts the single R3F Canvas, centralized CameraRig, Lighting, Environment,
 * Particles, PostProcessing, and lazy-loaded Scene modules in Milestone 02+.
 */
export function Galaxy({ children }: GalaxyProps) {
  return (
    <div
      id="galaxy-canvas-root"
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
