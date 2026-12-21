# Zoooki Collabs V2

A modern, Vercel-ready remake of the Zoooki Collabs VTuber merchandise & Stripe Checkout storefront.

## Tech Stack

- **React 19** with TypeScript
- **Vite 6** for fast builds and HMR
- **Tailwind CSS v4** for modern styling
- **React Router v7** for navigation
- **Stripe Checkout** with demo mode fallback

## Features

- **Full Product Catalog**: 5 exclusive HoloAdvent Mystique Merch items
  - Radiant Embrace Tee (T-shirt)
  - Whimsical Tales: Shiori's Chronicles Notebook Set
  - Twins' Playful Enchantment (Acrylic Standee)
  - Bimbo's Charm (Keychain)
  - Shiorin's Innocent Embrace (Hoodie)

- **Shopping Cart**: Add items, adjust quantities, localStorage persistence
- **Checkout Flow**: 
  - Real Stripe Checkout when `STRIPE_SECRET_KEY` is configured
  - Smooth demo checkout when no Stripe key is set
- **Order Management**: Local order history with status tracking
- **Responsive Design**: Mobile-first, works on all devices

## Pages

- `/` / `/campaign` - Home page with hero and products
- `/about` - About Zoooki Collabs
- `/contacts` - Contact information
- `/cart` - Shopping cart
- `/checkout` - Checkout form
- `/success` - Order confirmation
- `/cancel` - Order cancelled

## Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Deployment

This app is configured for Vercel deployment with:

- `vercel.json` for SPA routing and API rewrites
- Serverless API functions in `/api`
- Static assets properly cached

### Environment Variables

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | (Optional) Stripe secret key for real payments. If not set, demo mode is used. |

## Credits

- **Design & Development**: [Sceiiya](https://github.com/sceiiya)
- **Artists**:
  - E G G ([@zero0ix](https://twitter.com/zero0ix))
  - saiha ([@318_Saiha](https://twitter.com/318_Saiha))
  - Q12 ([@q12_flamingo](https://twitter.com/q12_flamingo))
  - Decrilus ([@decrilus](https://twitter.com/decrilus))
  - 魚 ([@sakanaillusts](https://twitter.com/sakanaillusts))

## License

This project is a remake of [sceiiya/zoooki-payments](https://github.com/sceiiya/zoooki-payments).
