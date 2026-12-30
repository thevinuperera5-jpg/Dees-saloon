# Architecture — Dees's Saloon (Beauty Galaxy)

## 1. Architectural Overview

Dees's Saloon — Beauty Galaxy is a Next.js (App Router) + React Three Fiber application structured around strict separation between:

- **Application UI (`src/app/`, `src/components/`)**: Accessible HTML/Tailwind overlays, navigation, panels, loaders, and booking UI.
- **3D Rendering Engine (`src/world/`)**: The single Three.js / React Three Fiber `<Canvas>` host (`Galaxy.tsx`), centralized `CameraRig.tsx`, `Lighting.tsx`, `Particles.tsx`, `Environment.tsx`, and `PostProcessing.tsx`.
- **Scenes (`src/scenes/`)**: Seven independently maintainable, lazy-loaded 3D scene modules registered through `src/scenes/registry.ts`.
- **Reusable 3D Entities (`src/entities/`)**: Scene-independent 3D meshes and rigs (`planet`, `cosmetic`, `salon-furniture`, `gallery-frame`).
- **Animation Systems (`src/animations/`)**: GSAP + ScrollTrigger camera timelines, transitions, scroll choreography, and micro-interactions decoupled from scene JSX.
- **Shaders (`src/shaders/`)**: Custom GLSL vertex/fragment shaders (`planet`, `nebula`, `atmosphere`, `hologram`).
- **State Management (`src/store/`)**: Zustand stores (`sceneStore`, `interactionStore`, `bookingStore`) acting as the single reactive bridge between the 3D world and React UI.
- **Static Content & Business Logic (`src/data/`, `src/lib/`)**: Pure TypeScript data catalogs and domain utilities (WhatsApp link builder, device/performance detection).

## 2. Folder Responsibilities

| Directory | Responsibility |
| --- | --- |
| `public/` | Static 3D models (`.glb`), textures, HDRI environments, gallery images, audio, and fonts. |
| `src/app/` | Next.js App Router entrypoints, global styles, metadata, loading, and 404 boundaries. |
| `src/components/` | Pure React UI overlays (navigation, loader, buttons, panels, booking, accessibility). |
| `src/world/` | Centralized 3D engine root, single `CameraRig`, global lighting, particles, environment, post-processing. |
| `src/scenes/` | Seven isolated 3D scene modules + `registry.ts` for lazy loading. |
| `src/entities/` | Reusable 3D objects shared across scenes. |
| `src/animations/` | GSAP / ScrollTrigger choreography separated from scene components. |
| `src/shaders/` | Custom GLSL shaders and material wrappers. |
| `src/store/` | Zustand state stores (`sceneStore`, `interactionStore`, `bookingStore`). |
| `src/hooks/` | Reusable React & R3F hooks. |
| `src/data/` | Typed static salon content (services, products, gallery, team, business info). |
| `src/lib/` | Framework-agnostic utilities (`whatsapp`, `device`, `performance`, `utils`). |
| `src/types/` | Shared TypeScript interfaces and types. |
| `src/config/` | Site and Three.js configuration constants. |
| `src/constants/` | Ordered scene metadata and immutable constants. |

## 3. World ↔ UI Communication

1. **Unidirectional State Bridge**: React UI components and 3D world/scene components never import each other directly for imperative control. Both read and dispatch actions through Zustand (`useSceneStore`, `useInteractionStore`, `useBookingStore`).
2. **Single Camera Controller**: `src/world/CameraRig.tsx` is the sole authoritative camera controller. UI navigation or scroll triggers update `activeScene` in `sceneStore`, and `CameraRig` executes the corresponding GSAP camera transition from `src/animations/camera/`.
3. **Lazy Scene Loading**: `src/scenes/registry.ts` registers each scene via `React.lazy` so heavy geometry and textures are only fetched when needed or preloaded in sequence.
4. **No Circular Dependencies**: Dependency flow follows:
   `types` / `constants` / `config` → `lib` / `data` / `store` → `animations` / `shaders` / `entities` → `scenes` → `world` / `components` → `app`.
