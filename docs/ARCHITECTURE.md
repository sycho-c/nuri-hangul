# Architecture

## Product Shape

`Nuri World / 누리의 한글 왕국` is a mobile-first landscape web game. The MVP is deployed as a static GitHub Pages app and should avoid backend dependencies until a later phase.

## App Flow

1. Entry landing screen.
2. User taps `모험 시작하기`.
3. App requests fullscreen through the Fullscreen API.
4. App attempts `screen.orientation.lock("landscape")`.
5. App enters the 16:9 game viewport.
6. If display mode setup fails, a friendly orientation overlay appears.

## Code Layout

- `src/app`: route composition and app shell.
- `src/features/entry`: first-entry landing and start action.
- `src/features/game`: landscape game viewport and game-specific UI.
- `src/lib`: browser APIs and framework-neutral utilities.
- `src/stores`: Zustand state stores.
- `src/styles`: Tailwind and global viewport styles.
- `assets/prototypes`: imported concept images used for visual direction.

## Routing

The app uses React Router with `HashRouter` so GitHub Pages can serve the MVP without server-side rewrite rules. This keeps refresh and direct entry behavior reliable on static hosting.

## Viewport Strategy

Game content is constrained to a responsive `16 / 9` viewport:

- width is limited by the browser width;
- height is limited by dynamic viewport height;
- the game area remains centered;
- surrounding browser space uses a dark stage background.

## State Strategy

Zustand is used for small UI state first. Game progression state should be added only after the first gameplay loop is defined.

## Deferred Systems

- Hangul lesson progression.
- Letter restoration gameplay.
- Audio and narration.
- Save data.
- Accessibility settings.
- Asset optimization pipeline.
