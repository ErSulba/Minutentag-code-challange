# Product Catalog

A small full-stack demo that showcases a beer product catalog. The frontend lets sales reps browse beer brands, drill into packaging details, and watch the stock & price for each SKU update in real time. A lightweight Express API serves the product list and SKU-level stock/price data that the React client polls on an interval.

## Tech Stack

- React 19 + Vite 7 for the SPA frontend
- Tailwind CSS for styling
- Express 4 for the API layer
- Turbo workspaces to coordinate the frontend and backend from the repo root

## Prerequisites

- Node.js 18 or newer (matches the repo's engines field)
- npm 10 (ships with recent Node 18 builds)

## Local Setup

1. Install dependencies for every workspace in one shot:
   ```bash
   npm install
   ```
2. Start both dev servers in parallel (backend on :3000, frontend on :5173 with an /api proxy):
   ```bash
   npm run dev
   ```
   Turbo will stream both processes; wait until you see Vite and the API server report that they are ready.
3. Visit the UI at http://localhost:5173. The Vite proxy forwards `/api/*` requests to the Express backend, so no extra configuration is needed during development.

### Running services individually

If you prefer two terminals, you can scope the scripts to each workspace:

```bash
npm run dev --workspace backend   # Express API with nodemon on http://localhost:3000
npm run dev --workspace frontend  # Vite dev server with HMR on http://localhost:5173
```

## Environment Variables

The frontend understands an optional `VITE_API_BASE` value for pointing at a deployed API. Leave it unset during local development so the Vite proxy handles requests. The backend currently only needs `PORT` if you want to override the default `3000`.

## Testing & Production Builds

- `npm run build` will run production builds for every workspace via Turbo (`vite build` for the frontend).
- No automated tests ship with the repo yet; add your own under each workspace and wire them into the respective `package.json` when you do.

## Packaging the Project

- `npm run bundle` removes everything listed in `.gitignore` (including `node_modules`, the Turbo cache, etc.) using `git clean -fdX`, then creates `project-bundle.zip` from the cleaned workspace. Run it from the repo root when you need a fresh archive for handoff.
- The clean step removes local dependencies; rerun `npm install` afterwards if you plan to keep developing locally.

## Repo Layout

```
frontend/   React client (routes in src/views, shared UI in src/components)
backend/    Express server (REST routes in server.mjs with JSON data under backend/)
```
