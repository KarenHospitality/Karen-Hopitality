# Karen Hospitality

Production Next.js (App Router + TypeScript + Tailwind CSS v4) website for **Karen Hospitality LLC**.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (next build --webpack)
npm run start    # serve production build
npm run lint     # ESLint check
```

## Project Structure

- `app/` — App Router pages, layout, global styles, Server Actions (`app/actions/contact.ts`), `not-found.tsx`, `sitemap.ts`, `robots.ts`, and metadata icons (`icon.png`, `apple-icon.png`, `opengraph-image.jpg`).
- `components/` — Modular UI (`components/ui/`), layout (`components/layout/`), and homepage sections (`components/home/`).
- `data/` — Centralized copy and configuration (`site.ts`, `hero-slides.ts`, `services.ts`, `sections.ts`, `not-found.ts`).
- `hooks/` — Lightweight React hooks (`useAutoplay.ts`, `useLockBodyScroll.ts`, `useReducedMotion.ts`, `useScrolled.ts`).
- `lib/` — SEO JSON-LD builders (`seo.ts`) and class helpers (`utils.ts`).
- `types/` — Shared TypeScript types (`content.ts`).
- `public/images/YYYY/MM/` — Optimized `.webp` website photography organized by year and month (`2026/12/`, `2027/01/`).
- `public/brand/` — Brand logo and crest (`logo-gold.png`, `crest-gold.png`).

## Updating Content & Media

- **Copy & Links**: Edit files in `data/` (`site.ts`, `hero-slides.ts`, `services.ts`, `sections.ts`, `not-found.ts`).
- **Images**: Add optimized `.webp` files under `public/images/YYYY/MM/` and update the `src` and `alt` fields in `data/`.
- **Testimonials**: Replace the sample quotes in `data/sections.ts` with client-approved quotes and set `isPlaceholder: false`.

## Environment Variables (`.env.local`)

See `.env.example`:
- `CONTACT_TO_EMAIL` — Destination email for consultation inquiries.
- `RESEND_API_KEY` — API key for transactional email delivery (TODO in `app/actions/contact.ts`).
- `NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS` — Set to `"true"` to show sample testimonials in production builds (`"false"` by default).
