# Zoooki Collabs V2

A modern, Vercel-ready remake of the [Zoooki Collabs](https://github.com/sceiiya/zoooki-payments) VTuber merchandise storefront with Stripe Checkout.

**Live demo:** https://zoooki-collabs-v2.vercel.app

## Key Features

- **Product catalog:** HoloAdvent Mystique merch items (T-shirt, notebook set, acrylic standee, keychain, hoodie)
- **Shopping cart (`/cart`):** add items, adjust quantities, persisted in `localStorage`
- **Checkout (`/checkout`):** creates a Stripe Checkout session through `/api/checkout` when `STRIPE_SECRET_KEY` is set, and falls back to a local demo checkout when it is not (or if Stripe returns an error)
- **Order result pages:** `/success` and `/cancel`
- **Info pages:** `/about` and `/contacts`
- **Routing:** `/` and `/home` redirect to `/campaign`
- **Responsive, mobile-first design**

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM v7
- React Context for cart state
- React Icons
- Vercel Serverless Functions (`@vercel/node`) in `api/`
- Stripe Node SDK
- oxlint for linting

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `STRIPE_SECRET_KEY` | Optional | Stripe secret key used by `/api/checkout` for real Checkout sessions. If unset, checkout runs in demo mode. |

## Local Development

Requires Node.js 18+ and pnpm. To run the `/api` serverless functions locally, use the Vercel CLI (`npx vercel dev`).

```bash
git clone https://github.com/sceiiya/zoooki-collabs-v2.git
cd zoooki-collabs-v2
git checkout prime

pnpm install
pnpm dev
```

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `pnpm dev` | `vite` | Start the development server |
| `pnpm build` | `tsc -b && vite build` | Type-check and build to `dist/` |
| `pnpm preview` | `vite preview` | Preview the production build |
| `pnpm lint` | `oxlint` | Run the linter |

## Deployment

Deployed on Vercel. `vercel.json` keeps `/api/*` routed to the serverless functions, rewrites all other paths to `index.html` for client-side routing, and sets cache headers for API responses and images.

## Credits

- Design and development: [Sceiiya](https://github.com/sceiiya)
- Artists: E G G ([@zero0ix](https://twitter.com/zero0ix)), saiha ([@318_Saiha](https://twitter.com/318_Saiha)), Q12 ([@q12_flamingo](https://twitter.com/q12_flamingo)), Decrilus ([@decrilus](https://twitter.com/decrilus)), 魚 ([@sakanaillusts](https://twitter.com/sakanaillusts))
