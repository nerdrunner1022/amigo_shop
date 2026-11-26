# Basilico

A restaurant website starter with a Next.js App Router frontend, NestJS API, and PostgreSQL persistence.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer
- Docker Compose (for local PostgreSQL)

## Local development

1. Copy `.env.example` to `.env` and set a local `POSTGRES_PASSWORD`. Use the same password in `DATABASE_URL`.
2. Start PostgreSQL: `docker compose up -d postgres`
3. Install workspace dependencies from the repository root: `npm install`
4. Start the API: `npm run dev:api`
5. In another terminal, start the website: `npm run dev:web`
6. Open [http://localhost:3000](http://localhost:3000).

The API listens on port 3001. Apply the checked-in TypeORM migration once with `npm run migration:run --workspace api`; it then serves:

- `GET /api` — health check
- `POST /api/reservations` — create a reservation request
- `POST /api/newsletter` — subscribe an email address

The reservation form accepts dates from today onward, 5:00–8:30 PM in half-hour intervals, parties of 1–8, and an optional note. The API validates request bodies, applies rate limits, and only allows the configured `WEB_ORIGIN`.

## Production

Set `DATABASE_URL`, `WEB_ORIGIN`, and `PORT` in the API environment; set `NEXT_PUBLIC_API_URL` to the public API base URL ending in `/api` when building the website. Run `npm run build`, apply migrations with `npm run migration:run --workspace api`, then start each workspace with `npm run start:prod --workspace api` and `npm run start --workspace web`. PostgreSQL schema synchronization is disabled.

The displayed address, phone, email, menu prices, and review quotes are sample content. Replace them with verified restaurant information before launch. The supplied video and photography URLs are remote demo assets.

## Vercel deployment

The repository contains two Vercel projects, one per workspace:

| Project | Root directory | Framework |
| --- | --- | --- |
| `basilico-web` | `apps/web` | Next.js |
| `basilico-api` | `apps/api` | NestJS (Node.js Function) |

Both projects install dependencies from the repository root (`cd ../.. && npm install`). Migrations do not run on startup, so concurrent cold starts cannot race. Run `npm run migration:run --workspace api` after provisioning a new database and whenever you add a migration.

Environment variables:

- API: `DATABASE_URL` (Neon Postgres pooled connection string), `WEB_ORIGIN` (comma-separated allowed origins), `PORT` (optional; Vercel sets it).
- Web: `NEXT_PUBLIC_API_URL` (the API base URL ending in `/api`, for example `https://basilico-api.example/api`). Built into the client bundle, so set it before building.

On Vercel preview deployments, API CORS also accepts `https://<name>.vercel.app` origins so previews can call each other. Production accepts only `WEB_ORIGIN`. Use the pooled Neon host for the API function and the direct host for migrations or administrative scripts.
