# Asset Guidelines — Dees's Saloon (Beauty Galaxy)

## 1. 3D Models (`.glb` / `.gltf`)

- **Format**: Binary glTF (`.glb`) only.
- **Compression**: Compress meshes with Draco (`gltf-transform optimize --compress draco`) before committing to `public/models/`.
- **Polygon Budget**:
  - Hero / interactive entities (planets, cosmetics): <= 25,000 triangles.
  - Background / decorative props: <= 8,000 triangles.
  - Combined active scene budget: <= 150,000 triangles.
- **Transforms & Origin**: Apply all transforms (`Scale = 1, 1, 1`), freeze rotation, and center pivot points appropriately (bottom-center for furniture, geometric center for floating planets/cosmetics).

## 2. Textures & Environments

- **Formats**: WebP or KTX2 (Basis Universal) for 3D textures; `.hdr` or `.exr` (low-res 1K) for IBL environments in `public/environments/`.
- **Resolution Caps**:
  - Hero objects: max `2048x2048`.
  - Standard props: max `1024x1024`.
  - Particle sprites / masks: max `512x512`.
- **Dimensions**: Always use power-of-two dimensions (`512`, `1024`, `2048`).
- **Color Space**: `sRGB` for albedo/baseColor/emissive maps; `Linear` for normal, roughness, metalness, and AO maps.

## 3. Naming Conventions

Use lowercase `kebab-case` with descriptive prefixes:

- Models: `planet-skin-care.glb`, `cosmetic-serum-bottle.glb`, `furniture-styling-chair.glb`
- Textures: `planet-rose-albedo.webp`, `planet-rose-normal.webp`, `nebula-spiral-mask.webp`
- Gallery: `gallery-transformation-01.webp`
- Audio: `ambient-cosmos-loop.mp3`, `ui-chime-select.mp3`

## 4. Directory Mapping

- `public/models/` — Organized by `planets/`, `cosmetics/`, `salon/`, `furniture/`, `decorative/`
- `public/textures/` — Organized by `planets/`, `nebula/`, `materials/`, `environments/`
- `public/environments/` — HDRI lighting maps
- `public/gallery/` — Optimized transformation photography
- `public/audio/` — Ambient and interaction soundscapes
- `public/fonts/` — Self-hosted display/body webfonts if required
- `public/images/` — Static UI icons, OG images, and fallbacks
