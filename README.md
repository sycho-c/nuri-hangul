# Nuri World / 누리의 한글 왕국

A GitHub Pages deployable web MVP for a children's Korean learning game.

The prototype starts as a browser-first React app. Children enter the world with Nuri, then restore Hangul that was erased by the Eraser Monster. The first playable target is a landscape fullscreen mobile experience.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Zustand
- Framer Motion
- GitHub Pages

## Local Development

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Mobile Play Target

- First screen shows a single large `모험 시작하기` button.
- On tap, the app requests fullscreen.
- Then it attempts to lock orientation to landscape.
- If fullscreen or orientation lock is unavailable, the app continues and shows:
  `휴대폰을 가로로 돌려서 시작해 주세요.`
- Game screens are designed around a centered 16:9 viewport.

## Current Scope

This repository currently contains the MVP skeleton, deployment setup, architecture notes, and prototype concept images. Full game mechanics are intentionally deferred.
