"use client";

import { Menu, Sparkles, X } from "lucide-react";
import { SCENE_ORDER, SCENES_METADATA } from "@/constants";
import { BUSINESS_INFO } from "@/data/business";
import { useInteractionStore, useSceneStore } from "@/store";

export function Navbar() {
  const activeScene = useSceneStore((state) => state.activeScene);
  const setActiveScene = useSceneStore((state) => state.setActiveScene);
  const isMenuOpen = useInteractionStore((state) => state.isMenuOpen);
  const setMenuOpen = useInteractionStore((state) => state.setMenuOpen);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-[#05050a]/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#intro"
          onClick={() => setActiveScene("intro")}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-widest text-white uppercase sm:text-base"
        >
          <Sparkles className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
          <span>{BUSINESS_INFO.name}</span>
          <span className="hidden text-xs font-normal tracking-wider text-white/50 sm:inline">
            / {BUSINESS_INFO.tagline}
          </span>
        </a>

        <nav aria-label="Primary scene navigation" className="hidden items-center gap-1 lg:flex">
          {SCENE_ORDER.map((sceneId) => {
            const scene = SCENES_METADATA[sceneId];
            const isActive = activeScene === sceneId;
            return (
              <a
                key={sceneId}
                href={scene.slug}
                onClick={() => setActiveScene(sceneId)}
                className={`rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                {scene.title}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Mobile scene navigation"
          className="border-t border-white/10 bg-[#05050a]/95 px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {SCENE_ORDER.map((sceneId) => {
              const scene = SCENES_METADATA[sceneId];
              const isActive = activeScene === sceneId;
              return (
                <li key={sceneId}>
                  <a
                    href={scene.slug}
                    onClick={() => {
                      setActiveScene(sceneId);
                      setMenuOpen(false);
                    }}
                    className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/5"
                    }`}
                  >
                    {scene.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
