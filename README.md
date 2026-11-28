# ORLÉA — Fine Everyday Jewellery Storefront

> **Elegance in Every Detail.**
> Luxury women's jewellery e-commerce storefront built with TypeScript, React, Tailwind CSS v4, Zustand, Radix UI, Framer Motion (`motion`), and Express.

## Architecture & Folder Structure

- `/server.ts` — Express server providing `/api/newsletter` (Klaviyo-ready), `/api/checkout` (Shopify checkout session handoff), `/robots.txt`, `/sitemap.xml`, and Vite dev/prod static serving on port 3000.
- `/src/components/ui` — Reusable editorial primitives (`Button`, `SectionHeading`, `Badge`, `Accordion`, `RingSizeGuideModal`, `Toast`, `AtelierVisual`).
- `/src/components/layout` — Storefront chrome (`AnnouncementBar`, `Header` with mega-menu and mobile drawer, `Footer`, `CartDrawer`, `SearchOverlay`, `CookieConsent`).
- `/src/components/home` — Homepage sections in exact editorial sequence (`HeroSection`, `CategoryGridSection`, `BestSellersSection`, `NewArrivalsSection`, `BrandStorySection`, `LifestyleGallerySection`, `NewsletterSection`).
- `/src/components/product` — `ProductCard` with studio/editorial cross-fade, metal swatches, wishlist toggle, and quick-add.
- `/src/pages` — Storefront views (`HomePage`, `CollectionPage`, `ProductDetailPage`, `WishlistPage`, `AccountPage`, `SearchResultsPage`, `OurStoryPage`, `NotFoundPage`).
- `/src/lib/shopify` — Typed Shopify Storefront API & Search abstraction (`getProducts`, `getCollectionByHandle`, `getProductByHandle`, `searchProducts`).
- `/src/lib/sanity` — Typed Sanity CMS abstraction (`getSiteContent`).
- `/src/lib/mock` — Typed mock product catalog and editorial CMS content mirroring live API shapes.
- `/src/store` — Zustand store managing bag state, `localStorage` guest wishlist, `localStorage` cookie consent, currency, and overlays.
- `/docs/image-guidelines.md` — Art direction, lighting, metal fidelity, and aspect-ratio specifications.

## Local Setup & Scripts

```bash
npm install
npm run dev      # Starts Express + Vite dev server on http://localhost:3000
npm run lint     # Type-checks with tsc --noEmit
npm run build    # Builds production client bundle into /dist
npm start        # Serves production Express + /dist
```

## Connecting Live Integrations

1. **Shopify Storefront API**: Copy `.env.example` to `.env`, set `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_TOKEN`, and replace the mock queries in `/src/lib/shopify/client.ts` with Storefront GraphQL `fetch` calls.
2. **Sanity CMS**: Set `SANITY_PROJECT_ID` and `SANITY_DATASET` in `.env` and swap `getSiteContent()` in `/src/lib/sanity/client.ts` with your GROQ query.
3. **Klaviyo Newsletter**: Set `KLAVIYO_API_KEY` and `KLAVIYO_LIST_ID` in `.env`. `/api/newsletter` automatically forwards consented subscribers to Klaviyo's bulk profile subscription endpoint.
4. **Analytics (GA4 & Meta Pixel)**: Set `GA_ID` and `META_PIXEL_ID` in `.env` and initialize scripts only when `useStore.getState().cookieConsent === 'accepted'`.

## Deployment

Deploy directly as a Node.js web service (`npm run build` followed by `npm start`) or adapt `/src/lib/*` and `/api/*` for Vercel serverless functions.
