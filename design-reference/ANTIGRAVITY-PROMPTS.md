# Antigravity prompts — Karen Hospitality homepage (Next.js)

How to use: paste **Prompt 0 (Master brief)** first. Then paste one phase prompt at a time and
review the result in the browser before moving on. Every phase ends with the agent stopping
and waiting for you.

Attach with the master brief (drag into the Antigravity chat):
- `design-reference/screenshots/desktop-1440-full.jpg`
- `design-reference/screenshots/mobile-390-full.jpg`

Attach with each phase: that phase's section screenshot (listed in the phase).

---

## Prompt 0 — Master brief (paste once, at the start)

```
You are a senior Next.js engineer and UI developer. Build the HOMEPAGE of the Karen Hospitality
website in this existing Next.js project, matching the approved design exactly and to production
quality (SEO, performance, accessibility).

CONTEXT
- Karen Hospitality Solutions LLC (Arlington Heights, IL) is a restaurant-opening partner:
  staffing, equipment & supplies, furniture, architecture/design & Vastu, menu design,
  chef recruitment from India, pre-opening support. Markets: Chicago, Illinois, Indiana, New Jersey.
- The approved design is "Option F · Signature".

SOURCE OF TRUTH (read all of these before writing any code)
1. AGENTS.md in the project root, and follow it (it may point to version-specific Next.js docs
   in node_modules/next/dist/docs — use those, not memory, for any Next.js API).
2. design-reference/DESIGN-SPEC.md — tokens, typography, every component's exact spec. This wins
   over everything else.
3. design-reference/option-f-reference.html — static HTML of the approved design. Open it and
   read its markup/styles for exact values. It is a REFERENCE ONLY: do not copy it as one big
   file; rebuild it as clean React components.
4. design-reference/screenshots/*.jpg — what it must look like (desktop 1440 and mobile 390).
5. /data/*.ts and /types/content.ts — all copy and content are already written. Import from
   /data; never hard-code copy in components.
6. /public/images and /public/brand — all images (WebP, already optimised) and logos.
   /app/icon.png, /app/apple-icon.png, /app/opengraph-image.jpg are ready (file-based metadata).

TECH RULES
- App Router + TypeScript (strict). React Server Components by default; "use client" only where
  interaction needs it (header scroll/menu, hero slider, testimonials slider, contact form).
- Inspect package.json and /styles first. If Tailwind CSS is installed, define the design tokens
  in the Tailwind theme (v4: @theme in the global CSS) and use utility classes. If it is not,
  use CSS Modules per component plus a /styles/tokens.css of CSS variables. Do not add a second
  styling system.
- Fonts with next/font/google: Plus Jakarta Sans (400–800) as --font-sans, Cinzel (500, 600) as
  --font-display, Cormorant Garamond italic (500, 600) as --font-accent. display: "swap".
- Images with next/image, correct `sizes`, only the first hero slide image preloaded.
- No UI/animation/carousel libraries (no framer-motion, swiper, slick, etc.). CSS transitions +
  small hooks in /hooks. Respect prefers-reduced-motion everywhere.
- Accessibility: WCAG 2.2 AA, real buttons/links/labels, visible focus rings, keyboard support,
  ARIA for carousels and the mobile menu, a skip-to-content link.
- SEO: exactly one <h1> (hero slide 1), metadata API, JSON-LD (ProfessionalService, WebSite,
  FAQPage), sitemap.ts, robots.ts.
- Folder layout:
    components/layout/   UtilityBar, Header, MobileMenu, Footer, Container, SkipLink
    components/home/     HeroSlider, ServicesMarquee, ServicesSection, ServiceCard, CtaBand,
                         ChefRecruitment, ProcessSection, WhyUsSection, Testimonials,
                         FaqSection, ContactSection, ContactForm
    components/ui/       Button, SectionHeading, Icon (inline SVG icons), Eyebrow
    hooks/               useAutoplay, useScrolled, useLockBodyScroll, useReducedMotion
    lib/                 seo.ts (JSON-LD builders), utils.ts
    app/page.tsx         composes the sections in the order in DESIGN-SPEC §2
- Section headings are Title Case exactly as written in /data.

WORKING METHOD
- We will build in phases. Do ONLY the phase I give you, then stop, run the dev server, check the
  result against the screenshot at 1440px, 768px and 390px widths, fix differences, and reply with:
  (a) files created/changed, (b) screenshot of the result, (c) anything that differs from the
  design and why. Wait for my "continue" before the next phase.
- Never invent facts, stats, prices or testimonials. Placeholders in /data stay placeholders.
- Keep the legal immigration disclaimer text exactly as in /data/sections.ts.

Reply now with: your reading of the project (Next.js version, styling setup, anything in AGENTS.md
that affects the plan) and a short plan for the phases below. Do not write code yet.

PHASES
1 Foundations (tokens, fonts, layout, metadata, base UI components)
2 Utility bar + Header + Mobile menu
3 Hero slider + Services marquee
4 Services grid + CTA band
5 Chef recruitment + Process
6 Why us + Testimonials
7 FAQ + Contact form
8 Footer
9 SEO, performance and accessibility pass
```

---

## Prompt 1 — Foundations

```
PHASE 1 — Foundations. Follow DESIGN-SPEC §1 and §4.

1. Design tokens: all colours, radii, shadows, container width, section spacing and breakpoints
   from DESIGN-SPEC §1 (Tailwind theme if Tailwind is installed, otherwise styles/tokens.css).
2. Fonts via next/font/google in app/layout.tsx exactly as specified, exposed as CSS variables.
   Body uses --font-sans; base colour --ink on --ivory background; smooth scrolling with
   scroll-margin-top on sections so anchor links clear the fixed header.
3. app/layout.tsx metadata: title template, default title, description from data/site.ts,
   metadataBase (site.url), canonical, Open Graph + Twitter, robots. Icons and OG image are the
   files already in /app.
4. Base UI components: Container, SectionHeading (eyebrow + h2 + optional italic accent span +
   optional right-side intro), Eyebrow, Button (variants: primary / outline-light / text-link;
   renders <a> or <button>), Icon (inline SVG set: phone, mail, map-pin, menu, close,
   arrow-right, arrow-left, check, user, globe, compass, infinity, star, linkedin, instagram,
   facebook).
5. SkipLink to #main. app/page.tsx with <main id="main"> and empty section placeholders in the
   final order (DESIGN-SPEC §2) with their ids.
6. lib/seo.ts with JSON-LD builders (ProfessionalService, WebSite, FAQPage) using data/site.ts
   and data/sections.ts; render them in page.tsx with <script type="application/ld+json">.

Done when: the page builds with no TypeScript/ESLint errors, fonts load, and an empty page shows
correct background/typography. Stop and report.
```

## Prompt 2 — Utility bar + Header + Mobile menu

Attach: `screenshots/section-01-top.jpg`

```
PHASE 2 — Utility bar, Header and Mobile menu. Follow DESIGN-SPEC §3.1 and §3.2 exactly and
match the top of the attached screenshot.

- UtilityBar (server component): text + tel/mailto links with icons; hidden < 640px.
- Header: glass pill (radius 999px, rgba(251,248,241,0.08) bg, 1px rgba(251,248,241,0.14) border,
  backdrop blur 14px), gold logo /brand/logo-gold.png (next/image, height 36px, 30px on mobile,
  alt "Karen Hospitality — Endless Hospitality Solutions"), nav from data/site.ts mainNav,
  primary CTA, menu button (< 1200px only).
- Both render OVER the hero image (positioned at the top of the hero section, transparent). For
  now, build a temporary dark emerald block (#0E3B2A, 780px tall) to preview on.
- Sticky: after 80px scroll the header becomes fixed with rgba(8,36,26,0.85) background and a
  subtle shadow (useScrolled hook). No layout shift.
- MobileMenu: right-side drawer, emerald bg, stacked links, CTA + phone at the bottom, closes on
  link click / Esc / overlay click, focus trap, aria-expanded/aria-controls, body scroll lock.
- Active section highlight in the nav while scrolling (IntersectionObserver) — subtle gold
  underline.

Check at 1440 / 1100 / 390px. Stop and report with screenshots.
```

## Prompt 3 — Hero slider + Services marquee

Attach: `screenshots/section-01-top.jpg`

```
PHASE 3 — Hero slider and Services marquee. Follow DESIGN-SPEC §3.3 and §3.4 exactly.

- HeroSlider ("use client") using data/hero-slides.ts and HERO_INTERVAL_MS (6000).
  * Background: 4 stacked next/image fill images; active = opacity 1 + scale(1.08) with
    transition "opacity 1.2s ease, transform 8s ease-out"; inactive = opacity 0 + scale(1).
    Only slide 1 is preloaded (use the current Next.js API for this per the bundled docs).
  * Overlay gradient as specified (flat 0.86 on mobile).
  * Text slides stacked with CSS grid (grid-area 1/1) so the height never jumps; fade + 16px rise.
  * Slide 1 heading is the page's only <h1>; others are <h2>. Cinzel, clamp(38px, 5.4vw, 74px).
  * Controls: counter "01 / 04" (aria-live polite), 4 dots with a gold progress bar that fills
    over the interval (CSS keyframes, restart on slide change, paused when paused), prev/next.
  * Autoplay with useAutoplay hook: pause on hover, on focus-within, when the tab is hidden; no
    autoplay and no zoom with prefers-reduced-motion. Inactive slides aria-hidden and their links
    tabIndex -1. Carousel ARIA roles as in the spec. Keyboard: Left/Right arrows when focused.
  * The UtilityBar + Header from phase 2 sit at the top of this section.
- ServicesMarquee: emerald strip, items twice for seamless loop, 40s linear, aria-hidden,
  stops for reduced motion.

Check: no CLS when slides change; Lighthouse LCP element is slide 1's image. Stop and report.
```

## Prompt 4 — Services grid + CTA band

Attach: `screenshots/section-02-services.jpg`

```
PHASE 4 — Services grid and CTA band. Follow DESIGN-SPEC §3.5 and §3.6.

- ServicesSection (server): SectionHeading "Seven Services." + italic accent "One Coordinated
  Launch." (Cormorant italic, antique gold) + right intro. Grid of 7 ServiceCard from
  data/services.ts + the dark CTA card (servicesCtaCard) = 8 tiles, 4 per row at 1440px.
- ServiceCard: image 200px (next/image with sizes), number, h3, description, "Learn more →";
  hover lift + image zoom. Respect objectPosition from data.
- CtaBand: rounded emerald panel with crest, heading, line, primary button + outline phone
  button. Below 640px stack the crest above the text and make buttons full width.

Check 1440 / 768 / 390. Stop and report.
```

## Prompt 5 — Chef recruitment + Process

Attach: `screenshots/section-03-chefs.jpg`, `screenshots/section-04-process.jpg`

```
PHASE 5 — Chef recruitment from India and Process. Follow DESIGN-SPEC §3.7 and §3.8.

- ChefRecruitment (id="chefs"): rounded 36px deep-emerald panel, image left / content right,
  4 numbered steps, disclaimer box. Keep the disclaimer text exactly.
- ProcessSection (id="process"): full-width sand background, centred heading, 4 cards; 4th card
  emerald. Equal heights.

Stop and report.
```

## Prompt 6 — Why us + Testimonials

Attach: `screenshots/section-05-about.jpg`, `screenshots/section-06-testimonials.jpg`

```
PHASE 6 — Why us and Testimonials. Follow DESIGN-SPEC §3.9 and §3.10.

- WhyUsSection (id="about"): heading row + 4 feature cards with mint icon chips (Icon component).
- Testimonials (id="testimonials", "use client"): emerald panel, left heading + prev/next,
  right glass card with stars, quote, name/business, dots. Manual navigation only; crossfade;
  aria-live="polite" on the quote region. Render items from data/sections.ts testimonials.
  Add a NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS flag (default true in dev) so placeholder
  quotes can be hidden in production until real ones are supplied — if all are hidden, hide the
  whole section.

Stop and report.
```

## Prompt 7 — FAQ + Contact form

Attach: `screenshots/section-07-faq.jpg`, `screenshots/section-08-contact.jpg`

```
PHASE 7 — FAQ and Contact. Follow DESIGN-SPEC §3.11 and §3.12.

- FaqSection (id="faq", server): native <details>/<summary> accordion from data/sections.ts faqs,
  first open, rotating "+" chip. Make sure the FAQPage JSON-LD uses the same data.
- ContactSection (id="contact"): rounded panel with background image + 0.88 overlay, left info
  (phone/email/address with icons), right ContactForm.
- ContactForm ("use client") with a Server Action in app/actions/contact.ts:
  * Fields: name, email, phone, location (city & state), message. Proper labels, autocomplete,
    required markers, inline errors, aria-describedby, disabled+loading state, success message,
    error message.
  * Zod validation on the server, a hidden honeypot field, and a simple in-memory rate limit.
  * Delivery: leave a clearly marked TODO that sends an email via a provider (e.g. Resend) using
    env vars CONTACT_TO_EMAIL and RESEND_API_KEY; add them to .env.example. For now log the
    submission server-side and return success.

Stop and report.
```

## Prompt 8 — Footer

Attach: `screenshots/section-09-footer.jpg`

```
PHASE 8 — Footer. Follow DESIGN-SPEC §3.13.

- Rounded 32px footer card: brand column (gold logo, promise, social icons — hide any with an
  empty URL in data/site.ts), Services and Company columns from data/sections.ts footerColumns,
  Contact column (phone, email, address, hours), bottom bar with © current year + legal name,
  Privacy Policy, Terms of Service, Back to top.
- Create simple placeholder pages app/privacy-policy/page.tsx and app/terms/page.tsx (heading +
  "Content coming soon"), noindex until real content exists, so footer links don't 404.

Stop and report.
```

## Prompt 9 — SEO, performance and accessibility pass

```
PHASE 9 — Final QA. Go through DESIGN-SPEC §4 and fix everything that falls short.

1. Run a production build (next build) — zero errors/warnings.
2. Lighthouse (mobile + desktop) on the production build: targets Performance ≥ 95,
   Accessibility 100, Best Practices 100, SEO 100. Fix LCP (hero image), CLS, unused JS.
3. Check: one <h1>; heading order; every image has meaningful alt (decorative = alt="");
   all interactive elements keyboard-reachable with visible focus; slider and menu usable by
   keyboard and screen reader; colour contrast AA; reduced-motion respected.
4. Validate JSON-LD (ProfessionalService, WebSite, FAQPage) and confirm sitemap.xml/robots.txt.
5. Compare the page side-by-side with design-reference/screenshots at 1440px and 390px and list
   any remaining visual differences, then fix them.
6. Write a short README section: how to run, where content lives (/data), how to replace images
   and testimonials, which env vars are needed.

Report with the Lighthouse scores and before/after screenshots.
```
