# Dees's Saloon — Beauty Galaxy

An interactive, futuristic 3D portfolio and salon experience built with Next.js (App Router), React Three Fiber, Three.js, GSAP, Zustand, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js (App Router), React, TypeScript (strict mode)
- **3D Engine**: Three.js, React Three Fiber, `@react-three/drei`
- **Animation & State**: GSAP + ScrollTrigger, Zustand
- **Styling & UI**: Tailwind CSS, Lucide React
- **Validation**: Zod
- **Testing & Quality**: Vitest, Playwright, ESLint, Prettier

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   ```bash
   cp .env.example .env.local
   ```

3. **Run development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run typecheck` | Run TypeScript compiler checks (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |
| `npm run format:check` | Verify Prettier formatting |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Asset Guidelines](docs/ASSET_GUIDELINES.md)
