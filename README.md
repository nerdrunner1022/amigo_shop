# Amigo’s

A restaurant website frontend built with Next.js App Router. The reservation and newsletter forms are demo-only: they validate input and show a confirmation, but do not send or store data.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local development

1. Install dependencies from the repository root: `npm install`
2. Start the website: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000).

## Vercel deployment

The repository root contains a `vercel.json` that defines **one Vercel project with one service**. Vercel Services is currently Beta.

| Service | Root | Framework | Public traffic |
| --- | --- | --- | --- |
| `web` | `apps/web` | Next.js | All paths via the catch-all rewrite |

There are no bindings: the frontend no longer calls a backend service. The service installs dependencies from the repository root (`cd ../.. && npm install`) and runs `cd ../.. && npm run build --workspace web`.

The displayed address, phone, email, menu prices, and review quotes are sample content. Replace them with verified restaurant information before launch. The supplied video and photography URLs are remote demo assets.
