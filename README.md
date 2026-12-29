# Babi’s Fashion

A Next.js storefront for Western and Traditional Wear. Shoppers select a size, colour and quantity, then review a prefilled order in WhatsApp. The site does not process payments or store orders.

## Local setup

Use Node.js 22 and npm. Run `npm ci`, copy `.env.example` to `.env.local` for local overrides, then run `npm run dev`. Open http://localhost:3000.

## Production and testing

- Run `npm run lint` and `npm run typecheck` to check the source.
- Run `npm run build` to generate product preview JPEGs and build the storefront.
- Run `npm test` after building. The tests use installed Google Chrome and intercept outgoing WhatsApp links.
- Run `npm start` to serve the production build.

## Before launch

Review sample inventory, prices and availability in `src/data/products.ts` and policies in `src/app/[policy]/page.tsx`. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building so WhatsApp can access product previews. WhatsApp controls whether a preview appears. Set `NEXT_PUBLIC_LAUNCH_APPROVED=true` after review to enable indexing and configured analytics. Rebuild after changing public settings. Never put secrets in public variables.
