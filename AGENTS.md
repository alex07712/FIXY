# Fixy project instructions

Fixy is a React web application built with Vite. Keep the interface mobile-first and responsive; the primary use case is reporting campus maintenance issues from a phone.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

Run lint, typecheck, and build before completing implementation work.

## Structure

- `src/App.jsx` contains routes and page composition.
- `src/styles.css` contains responsive styles.
- Put reusable components and service clients under `src/`.
- Use React Router for navigation.

## Data and deployment

- Use Supabase through `@supabase/supabase-js` and `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` environment variables.
- Never expose Supabase service-role keys in browser code.
- The static site is deployed with Vercel. Keep the route rewrite in `vercel.json`.
