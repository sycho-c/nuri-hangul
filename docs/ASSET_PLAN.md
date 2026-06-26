# Asset Plan

## Imported Prototype Images

The concept images live in `assets/prototypes`:

- `concept-01.png`
- `concept-02.png`
- `concept-03.png`
- `concept-04.png`
- `concept-05.png`
- `concept-06.png`
- `concept-07.png`
- `concept-08.png`

These are reference images for mood, characters, world design, and UI direction. They are not yet optimized as runtime game assets.

## Runtime Asset Direction

Before using concept images directly in the app, create optimized runtime assets:

- `public/assets/backgrounds`
- `public/assets/characters`
- `public/assets/ui`
- `public/assets/letters`
- `public/assets/audio`

Use compressed image formats for production where possible:

- WebP or AVIF for backgrounds and illustrations.
- PNG for transparent UI pieces when needed.
- SVG for simple icons and vector UI only.

## First Gameplay Asset Needs

The first playable loop should need only a small set:

- Nuri character idle pose.
- Eraser Monster hint or silhouette.
- One restored kingdom background.
- One damaged kingdom background.
- Basic Hangul letter tiles.
- Large touch buttons for young children.

## Naming Rules

- Use lowercase English filenames.
- Use kebab-case.
- Keep Korean text inside content files or UI code, not filenames.
- Include dimensions or role when useful, for example `kingdom-bg-damaged-16x9.webp`.
