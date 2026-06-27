# Nuri World / 누리의 한글 왕국

GitHub Pages web MVP for a children's Korean learning game about restoring erased Hangul in a fantasy kingdom.

This GitHub Pages web version is a free full-use prototype. Monetization and parent-gate flows are excluded from the active demo.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Zustand
- Framer Motion
- GitHub Pages

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Deploy

GitHub Actions deployment is configured in `.github/workflows/deploy.yml`.
The workflow builds with `npm run build` and publishes the `dist` folder to GitHub Pages.

In GitHub repository settings, set `Settings` -> `Pages` -> `Source` to `GitHub Actions`.

Manual deploy to the `gh-pages` branch is available as a fallback:

```bash
npm run deploy
```

The Vite base path is set to `/nuri-hangul/` for project GitHub Pages hosting.
React Router uses `HashRouter` for simple GitHub Pages refresh compatibility.

## Current Scope

The current prototype includes boot fullscreen/orientation flow, title, intro story, world map, consonants, vowels, syllable combinations, simple words, final review, festival ending, and progress reset settings.

Active route flow:

- `/boot`
- `/title`
- `/story/intro`
- `/world`
- `/region/memory-meadow`
- `/region/echo-lake`
- `/region/letter-tower`
- `/region/nameless-village`
- `/region/monster-castle`
- `/ending/festival`
- `/settings`

See `docs/DEPLOYMENT.md` for the full deployment guide and production checklist.
