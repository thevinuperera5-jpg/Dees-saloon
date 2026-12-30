# Development Roadmap — Dees's Saloon (Beauty Galaxy)

## Milestones Overview

| # | Milestone | Completion Criteria |
| --- | --- | --- |
| 01 | **Project Initialization & Architecture** | Folder structure, TypeScript strict mode, ESLint, Prettier, Tailwind, Vitest, Playwright, Zustand stores, minimal cosmic layout, and passing build/tests. |
| 02 | **Core 3D World & Camera System** | R3F `<Canvas>` inside `Galaxy.tsx`, centralized `CameraRig.tsx` with GSAP transitions, global `Lighting`, `Environment`, `Particles`, and `sceneStore` integration. |
| 03 | **Scene 01: Cosmic Entrance** | Opening cosmic portal, brand reveal typography, entry CTA, and smooth camera transition into the galaxy. |
| 04 | **Scene 02: Beauty Solar System** | Interactive planetary service orbits, hover/select states via `interactionStore`, and service detail panel integration. |
| 05 | **Scene 03: Cosmic Beauty Laboratory** | 3D cosmetic entities, formulation showcases, interactive inspection, and `products.ts` integration. |
| 06 | **Scene 04: Futuristic Salon** | Spatial 3D salon interior with `salon-furniture` entities, ambient lighting, and guided camera hotspots. |
| 07 | **Scene 05: Beauty Transformation Gallery** | 3D `gallery-frame` exhibition using curated salon photography, lightbox/detail overlay, and keyboard navigation. |
| 08 | **Scene 06: Meet the Beauty Artists** | Interactive artist showcase cards/holograms linked to `team.ts` specialties and direct booking pre-selection. |
| 09 | **Scene 07: WhatsApp Booking Experience** | Complete booking flow (`bookingStore`, Zod validation, `whatsapp.ts` deep-link generation) with confirmation UI. |
| 10 | **Optimization, Shaders & Post-Processing** | Custom GLSL shaders, `PostProcessing.tsx` bloom/vignette, Draco/KTX2 asset compression, and adaptive `PerformanceTier` DPR scaling. |
| 11 | **Accessibility & Responsive Polish** | Reduced-motion mode, keyboard scene navigation, screen-reader landmarks, mobile touch/viewport tuning, and fallback UI. |
| 12 | **QA, E2E Testing & Production Release** | Full Playwright E2E suite, Lighthouse/WebGL performance audit, SEO metadata, and production deployment verification. |
