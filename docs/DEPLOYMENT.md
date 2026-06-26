# Deployment

The app is configured for GitHub Pages project hosting.

Vite base path:

```ts
base: "/nuri-hangul/"
```

Manual deployment:

```bash
npm run deploy
```

GitHub Actions deployment:

- Workflow: `.github/workflows/deploy.yml`
- Build command: `npm run build`
- Published directory: `dist`

React Router uses hash routing so the app works without server rewrite rules.
