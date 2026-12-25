# Jamaica Low Cost Homes (JLCH)

Modern architectural website for **Jamaica Low Cost Homes** — designing, sourcing, shipping, building, and maintaining hurricane-resilient, pre-fabricated modular homes across all 14 parishes of Jamaica.

**Live Preview:** [jmcl-fawn.vercel.app](https://jmcl-fawn.vercel.app)

## Core Services

- **Supply to Jamaica Port** (`/services/supply-to-port`) — Containerized G550 galvanized steel home kits delivered CIF to Kingston Freeport or Montego Bay with stamped builder plans and clearing documentation.
- **Assemble On-Site** (`/services/assemble-on-site`) — Islandwide port haulage, pier/slab foundation coordination, structural lock-up, MEP installation, and ongoing maintenance.
- **Bespoke Design Service** (`/services/bespoke-design`) — End-to-end custom modular architecture (`Design / Build / Ship / Assemble`) tailored for sloped lots, family residences, and hospitality retreats.

## Pre-Fabricated Home Kits (`/homes`)

- **1 Bed · The Blue Mountain 520** (`/homes/1-bed`) — 520 sq ft interior + 160 sq ft veranda (`1 × 40ft HC` container)
- **2 Bed · The Ocho Rios 920** (`/homes/2-bed`) — 920 sq ft interior + 240 sq ft veranda (`1 × 40ft HC + 1 × 20ft`)
- **3 Bed · The Negril 1340** (`/homes/3-bed`) — 1,340 sq ft interior + 360 sq ft veranda (`2 × 40ft HC`)

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, static HTML export via `output: "export"`)
- **UI & Styling:** React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`, Lucide Icons
- **Motion:** Framer Motion `15.0.3`
- **Deployment:** Automated static build (`./out/`) & FTPS deployment via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

## Local Development & Static Build

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Run ESLint checks
npm run lint

# Generate static HTML export into ./out/
npm run build
```
