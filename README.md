# Karen Hospitality — Antigravity handoff kit (Option F · Signature)

Everything Antigravity needs to build the homepage in your Next.js project.

## 1. Copy into your project

The folders in this kit match your project's structure. Copy them into the project root
(`Karen-Hospitality/`) and merge:

| Kit folder | Goes to | What's inside |
|---|---|---|
| `public/images/` | `public/images/` | 10 optimised WebP photos (hero images 2000px, others 1200px) |
| `public/brand/` | `public/brand/` | Logos (gold for dark backgrounds, emerald for light) + crests, PNG and WebP |
| `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.jpg` | `app/` | Favicon, Apple touch icon, social-share image (Next.js picks these up automatically) |
| `data/` | `data/` | All homepage copy: site info, nav, hero slides, services, FAQs, etc. |
| `types/content.ts` | `types/` | TypeScript types for the data |
| `design-reference/` | `design-reference/` (new folder at the project root) | Design spec, prompts, static HTML reference, screenshots |

If `app/favicon.ico` exists from create-next-app, delete it so `app/icon.png` is used.

## 2. Start Antigravity

1. Open `design-reference/ANTIGRAVITY-PROMPTS.md`.
2. Paste **Prompt 0 (Master brief)** and attach `design-reference/screenshots/desktop-1440-full.jpg`
   and `mobile-390-full.jpg`.
3. Then paste Prompts 1 → 9, one at a time, attaching the section screenshot named in each.
   Review in the browser before saying "continue".

## 3. Also attach / keep handy (from your own files)

- The **Brand Book PDF** (colours, logo usage) — optional, the spec already contains the tokens.
- Your original **Brand Files folder** — the kit already includes cropped web versions of the
  logos and crest; use the originals if Antigravity asks for SVG/print versions.

## 4. What's still a placeholder

- Testimonials (3) — real, client-approved quotes needed.
- Production domain (`data/site.ts → url`), social profile URLs, hours/time zone.
- Privacy Policy and Terms pages.
- Photos are Unsplash stock (free licence, see `CREDITS.md`) — replace with the client's own
  project photos when available; keep the same file names to avoid code changes.

## 5. Static reference

Open `design-reference/option-f-reference.html` in a browser (keep it inside this kit or next to
`public/` so the images resolve). It is the approved design as plain HTML with working slider and
testimonials, for exact measurements — not production code.


---

## 6. Running & Maintaining the Next.js Application

### Local Development & Production Build
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint check
```

### Where Content Lives (`/data`)
All homepage copy, navigation, services, FAQs, and company facts are centralized in `/data`:
- `data/site.ts` — Company name, phone, email, address, hours, social links, navigation (`mainNav`), primary CTA, and marquee items.
- `data/hero-slides.ts` — Hero carousel slides (`heroSlides`) and autoplay interval (`HERO_INTERVAL_MS`).
- `data/services.ts` — Seven service cards (`services`) and the 8th emerald CTA card (`servicesCtaCard`).
- `data/sections.ts` — Chef recruitment steps & legal disclaimer, process steps, why-us features, testimonials, FAQs, CTA band, contact copy, and footer links.

### Replacing Images & Testimonials
- **Images**: Website images are organized by year and month in `public/images/2026/12/` (and logos in `public/brand/`). Add new optimized `.webp` files in `public/images/YYYY/MM/` and update the paths/alt text in `data/hero-slides.ts`, `data/services.ts`, and `data/sections.ts`.
- **Testimonials**: Update `testimonials` in `data/sections.ts` with client-approved quotes and set `isPlaceholder: false`. Until real quotes are added, placeholder testimonials are hidden in production unless `NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS="true"` is set.

### Environment Variables (`.env.local`)
See `.env.example`:
- `CONTACT_TO_EMAIL` — Destination email for consultation inquiries.
- `RESEND_API_KEY` — API key for transactional email delivery (TODO in `app/actions/contact.ts`).
- `NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS` — Set to `"true"` to show placeholder testimonials in production builds (`"false"` by default).
