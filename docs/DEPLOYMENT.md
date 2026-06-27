# Deployment

This project is a Vite React app deployed to GitHub Pages from GitHub Actions.

## Hosting Setup

- Repository name: `nuri-hangul`
- Vite base path: `/nuri-hangul/`
- Router: `HashRouter`
- Build command: `npm run build`
- Output folder: `dist`
- GitHub Actions workflow: `.github/workflows/deploy.yml`

`HashRouter` keeps routes after the `#` fragment, so GitHub Pages can refresh or reopen deep app screens without server rewrite rules.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite. For mobile testing on the same Wi-Fi network, run:

```bash
npm run dev -- --host 0.0.0.0
```

Then open the shown network URL on the phone.

## Build

Create a production build:

```bash
npm run build
```

Preview the built app locally:

```bash
npm run preview
```

The production files are written to `dist/`.

## Deploy With GitHub Actions

The preferred deployment path is GitHub Actions.

1. Push changes to `main`.
2. GitHub runs `.github/workflows/deploy.yml`.
3. The workflow installs dependencies with `npm ci`.
4. The workflow runs `npm run build`.
5. The `dist` folder is uploaded with `actions/upload-pages-artifact`.
6. GitHub Pages publishes the artifact with `actions/deploy-pages`.

You can also trigger the workflow manually from the Actions tab because `workflow_dispatch` is enabled.

## Enable GitHub Pages

In the GitHub repository settings:

1. Go to `Settings` -> `Pages`.
2. Under `Build and deployment`, set `Source` to `GitHub Actions`.
3. Save the setting.
4. Push to `main` or run the deploy workflow manually.
5. Open the published Pages URL after the workflow completes.

Expected project Pages URL:

```text
https://<github-user-or-org>.github.io/nuri-hangul/
```

## Manual Deploy Fallback

The project also includes a `gh-pages` script:

```bash
npm run deploy
```

Use this only as a fallback. The GitHub Actions artifact deployment is the primary deployment method.

## Mobile Phone Test

1. Open the GitHub Pages URL on a phone.
2. Tap `모험 시작하기`.
3. Confirm fullscreen is requested.
4. Rotate the phone to landscape.
5. Confirm the 16:9 game viewport is centered and scaled.
6. Play through:
   - title screen
   - intro story
   - world map
   - Memory Meadow consonant stages
   - Echo Lake vowel stages
   - Letter Tower syllable stages
   - Nameless Village word stages
   - Monster Castle review
   - Festival ending
7. Refresh the browser on a deep route and confirm the app still loads.
8. Return to the world map and confirm progress state persisted.

## Production Checklist

- `npm run lint` passes.
- `npm run build` passes.
- Vite `base` matches the repository name: `/nuri-hangul/`.
- Router uses `HashRouter` for GitHub Pages refresh compatibility.
- Public assets load under the GitHub Pages base path.
- GitHub Pages source is set to `GitHub Actions`.
- Deploy workflow completes successfully on `main`.
- App opens on the GitHub Pages URL.
- Mobile landscape fullscreen flow does not block unsupported browsers.
- The orientation fallback overlay appears in portrait mobile cases.
- Zustand localStorage progress persists after refresh.
- Active GitHub Pages demo remains free and does not route to parent gate or purchase flows.
