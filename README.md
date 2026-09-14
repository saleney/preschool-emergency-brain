# Preschool Emergency Brain

Quick stories, songs, transitions and classroom activities for preschool teachers.

## Run locally

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Open the displayed local URL with `/preschool-emergency-brain/`. `npm test` type-checks, builds and checks the production entry and its assets. `npm run preview` serves that production build.

## Deployment

GitHub Actions deploys `dist/` to GitHub Pages when `main` changes. The project base path is `/preschool-emergency-brain/`.

The app is client-side React. No server, database, authentication, environment secrets or Sites account is required. Activity content and UI live in `app/page.tsx`; styling lives in `app/globals.css`.

## Preservation

Migrated from the publicly verified `a3e43af` checkpoint without changing the activity component or stylesheet. The previous Sites deployment remains available temporarily; migration does not retire it or change the Playground homepage.

The old Worker-rendered test required a development-only metadata tag. That server-specific test was replaced with a static production-entry asset check, not a production metadata workaround.
