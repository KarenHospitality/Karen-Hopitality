# Karen Hospitality — Homepage Design Spec (Option F · Signature)

The approved design is **Option F · Signature**. The pixel reference is
`design-reference/option-f-reference.html` (open it in a browser) and the screenshots in
`design-reference/screenshots/`. Where this spec and the reference disagree, **this spec wins**
(it includes the mobile fixes listed at the end).

---

## 1. Design tokens

### Colours (from the Brand Book)

| Token | Hex | Use |
|---|---|---|
| `--emerald` | `#0E3B2A` | Primary brand. Headings on light, dark sections, cards |
| `--emerald-deep` | `#08241A` | Chef section background, deepest surfaces |
| `--emerald-footer` | `#0A2C20` | Footer card |
| `--gold` | `#C9A45C` | Accents on dark: eyebrows, icons, numerals, rules, progress bar |
| `--gold-antique` | `#7E6026` | Accent text on light (passes AA on ivory) |
| `--ivory` | `#FBF8F1` | Page background, light text on dark |
| `--pearl` | `#EADBB8` | Body text on dark |
| `--sand` | `#F1EBDD` | Process section background, icon chips, FAQ "+" chip |
| `--mint` | `#E9F0EC` | Why-us icon chip |
| `--garnet` | `#8E1B2A` | **Only** the "Request a Consultation" buttons |
| `--ink` | `#1F2E27` | Default body text on light |
| `--text-muted` | `#45524B` | Paragraphs on light |
| `--text-subtle` | `#5E6A63` | Small print on light |
| `--muted-on-dark` | `#CDBF9E` | Small print on dark |
| `--border` | `#EDE5D3` | Card borders |
| `--border-input` | `#E3DCCB` | Form inputs |

Rules: garnet is never a background for anything but the primary CTA button. Gold text is only on dark backgrounds; on light backgrounds use `--gold-antique`.

### Typography (load with `next/font/google`, `display: "swap"`)

| Role | Family | Weights | CSS variable |
|---|---|---|---|
| UI + body + section headings | **Plus Jakarta Sans** | 400, 500, 600, 700, 800 | `--font-sans` |
| Hero slide headings + logo-style numerals | **Cinzel** | 500, 600 | `--font-display` |
| Elegant italic accents | **Cormorant Garamond** *italic* | 500, 600 | `--font-accent` |

Type scale:

| Element | Font | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero heading (h1 on slide 1, h2 on others) | Cinzel | `clamp(38px, 5.4vw, 74px)` | 600 | 1.08 | 0 |
| Section h2 | Jakarta | `clamp(32px, 3.6vw, 50px)` | 800 | 1.1 | -0.02em |
| Section h2 italic accent span | Cormorant italic | 1.1em of parent | 600 | — | — colour `--gold-antique` |
| Card h3 | Jakarta | 19px | 700 | 1.3 | — |
| Eyebrow | Jakarta | 13–14px | 700 | — | 0.14em, UPPERCASE, `--gold-antique` (light) / `--gold` (dark) |
| Hero eyebrow | Jakarta | 13px | 600 | — | 0.24em, uppercase, gold, with a 40px gold rule before it |
| Body | Jakarta | 16px (lead 18–19px) | 400 | 1.6 | — |
| Small | Jakarta | 13–15px | 400–600 | — | — |

All section headings are **Title Case (every word capitalised)**, e.g. "From First Call To Opening Day".

### Spacing, radius, shadow

- Container: `max-width: 1240px; padding-inline: 24px;` centred.
- Section vertical rhythm: `112px` top/bottom on desktop, `72px` on ≤ 768px.
- Grid gaps: 20px (cards), 40–64px (two-column layouts).
- Radii: buttons `999px` (pill); cards `22–24px`; feature panels (chef, testimonials, contact) `36px`; footer card `32px`; form inputs `14px`; icon chips `16px`.
- Card hover: `translateY(-4px)` + `box-shadow: 0 20px 48px rgba(14,59,42,0.12)`; service card image `scale(1.05)` over 0.5s.
- Floating shadow: `0 16px 40px rgba(0,0,0,0.25)`.

### Breakpoints

- `≥ 1200px` desktop: full nav.
- `< 1200px`: nav links collapse into a menu button (drawer).
- `< 640px`: utility bar hidden, header CTA hidden (menu button only), logo height 30px.
- Grids use `repeat(auto-fit, minmax(min(270px, 100%), 1fr))` so they collapse naturally.

### Buttons

- **Primary**: bg `--garnet`, text white, 600, `padding: 16px 30px`, min-height 54px, pill. Hover: `translateY(-2px)` + `filter: brightness(1.1)`.
- **Secondary on dark**: transparent, `1px solid --gold`, ivory text, same size.
- **Text link**: Jakarta 600 14px, emerald, underline, "→".
- Min touch target 44px everywhere.

---

## 2. Page structure (top → bottom)

| # | Section | id | Background |
|---|---|---|---|
| 1 | Utility bar + glass header (inside hero) | — | over photo |
| 2 | Hero slider (4 slides) | `top` | photo + emerald gradient |
| 3 | Services marquee strip | — | `--emerald` |
| 4 | Services grid (7 cards + CTA card) | `services` | ivory |
| 5 | Mid-page CTA band | — | emerald rounded panel |
| 6 | Chef recruitment from India | `chefs` | `--emerald-deep` rounded panel |
| 7 | Process (4 steps) | `process` | `--sand` full width |
| 8 | Why us (4 feature cards) | `about` | ivory |
| 9 | Testimonials slider | `testimonials` | emerald rounded panel |
| 10 | FAQ (accordion) | `faq` | ivory |
| 11 | Contact (form) | `contact` | photo + 88% deep-emerald overlay, rounded panel |
| 12 | Footer | — | `--emerald-footer` rounded card |

Content for every section is in `/data` — **do not hard-code copy in components**.

---

## 3. Component specs

### 3.1 Utility bar (`components/layout/UtilityBar.tsx`)
- Sits at the very top of the hero, over the photo. Background `rgba(8,36,26,0.55)`, bottom border `1px rgba(201,164,92,0.25)`, 13px pearl text, padding 10px 24px.
- Left: `site.utilityBarText`. Right: phone (tel: link) + email (mailto: link), each with a 14px stroke icon.
- Hidden below 640px.

### 3.2 Header (`components/layout/Header.tsx`)
- Wrapper padding `16px 24px`. Inner: rounded **glass pill** — `border-radius: 999px; background: rgba(251,248,241,0.08); border: 1px solid rgba(251,248,241,0.14); backdrop-filter: blur(14px); padding: 10px 10px 10px 24px`.
- Left: gold logo (`/brand/logo-gold.png`, height 36px desktop, 30px mobile).
- Right: nav links (Jakarta 15px/500, ivory), then primary CTA (smaller: `12px 22px`, min-height 46px), then a menu button (46px circle, hidden ≥ 1200px).
- **Sticky behaviour (build it):** after the user scrolls past ~80px, the header becomes `position: fixed` at top with background `rgba(8,36,26,0.85)`; transition 0.3s. Utility bar scrolls away.
- Mobile drawer: full-height panel from the right, emerald background, links stacked 20px, CTA at bottom, closes on link click / Esc / overlay click, focus trapped, `aria-expanded` on the button, body scroll locked while open.

### 3.3 Hero slider (`components/home/HeroSlider.tsx` — client component)
- Section `min-height: 780px` (desktop), `640px` (mobile); flex column; overflow hidden.
- **Background layer:** all 4 images absolutely positioned (`next/image` with `fill`, `sizes="100vw"`, `object-fit: cover`). Active image `opacity: 1; transform: scale(1.08)` with `transition: opacity 1.2s ease, transform 8s ease-out` (slow Ken Burns zoom); inactive `opacity: 0; scale(1)`. **Only slide 1's image is preloaded/high priority**; the others are lazy.
- **Overlay:** `linear-gradient(90deg, rgba(10,44,32,0.94) 0%, rgba(10,44,32,0.82) 45%, rgba(10,44,32,0.35) 100%)`. Mobile: use `rgba(10,44,32,0.86)` flat for legibility.
- **Text stack:** CSS grid, every slide in `grid-area: 1/1` (so height never jumps). Active `opacity 1, translateY(0), visibility visible`; inactive `opacity 0, translateY(16px), visibility hidden`; transition 0.9s. Content padding `72px 24px 88px`.
- Each slide: eyebrow (with 40px gold rule) → heading (Cinzel; **slide 1 is the page's only `<h1>`**, others `<h2>`) → description (18px, pearl, max 560px) → buttons (Primary + Secondary-on-dark).
- **Controls row** (below the text, left-aligned): counter `01 / 04` (Cinzel 15px ivory, `aria-live="polite"`), 4 dot buttons (height 4px; inactive 28px wide `rgba(251,248,241,0.25)`; active 64px with a gold bar that fills from 0→100% over the interval via CSS animation), prev (44px circle, gold border) and next (44px circle, gold fill) buttons.
- Behaviour: auto-advance every `HERO_INTERVAL_MS` (6000). Pause on hover and on keyboard focus inside the hero. Clicking a dot/arrow jumps and restarts the timer. Respect `prefers-reduced-motion` (no autoplay, no zoom, instant crossfade). Pause when the tab is hidden (`visibilitychange`).
- A11y: `<section aria-roledescription="carousel" aria-label="Karen Hospitality highlights">`; each slide `role="group" aria-roledescription="slide" aria-label="1 of 4"`; inactive slides `aria-hidden="true"` and their links `tabIndex={-1}`.

### 3.4 Services marquee (`components/home/ServicesMarquee.tsx`)
- Full-width strip, bg `--emerald`, top border `1px rgba(201,164,92,0.25)`, padding 22px 0.
- Items from `marqueeItems`, Jakarta 22px/700 pearl, separated by gold "✦" with 48px gap.
- Infinite CSS scroll (`translateX(0 → -50%)`, 40s linear) with the list rendered twice. `aria-hidden="true"`. Stops for `prefers-reduced-motion`.

### 3.5 Services grid (`components/home/ServicesSection.tsx`)
- Header row: left = eyebrow "What we do" + h2 "Seven Services. *One Coordinated Launch.*" (italic part in Cormorant, antique gold); right = paragraph (max 400px).
- Grid of 8: 7 service cards + 1 CTA card.
- **Service card:** white, 1px `--border`, radius 22px, overflow hidden. Image 200px tall (`next/image`, `sizes="(min-width:1200px) 300px, (min-width:640px) 50vw, 100vw"`). Body padding `22px 24px 26px`: number (13px/700 antique gold) → h3 → description (15px muted, grows) → "Learn more →".
- **CTA card:** emerald, radius 22px, padding 32px 28px, min-height 300px: gold crest 64px → Cormorant italic 30px ivory text → gold "Book a consultation →". Whole card is a link.

### 3.6 CTA band (`components/home/CtaBand.tsx`)
- Rounded (28px) emerald panel inside the container, padding `40px clamp(24px,4vw,56px)`.
- Left: gold crest (68px) + h2 (Jakarta 800, `clamp(22px, 2.2vw, 30px)`, ivory) + one line (pearl). Right: primary button + outline phone button (gold border, phone icon).
- **Mobile fix:** below 640px stack the crest above the text (the reference squeezes them side by side).

### 3.7 Chef recruitment (`components/home/ChefRecruitment.tsx`)
- Rounded 36px panel, bg `--emerald-deep`, two columns: image left (min-height 480px, cover), content right (padding `64px clamp(24px,5vw,64px)`).
- Eyebrow "India → USA" (gold) → h2 (ivory) → 4 numbered steps (36px gold circles, deep-emerald numerals; title ivory 600, description pearl) → disclaimer box (13px, `rgba(251,248,241,0.06)` bg, radius 14px). **The disclaimer is legally required — keep it.**

### 3.8 Process (`components/home/ProcessSection.tsx`)
- Full-width `--sand` background. Centred eyebrow + h2.
- 4 cards (ivory, radius 24px, padding 32px 28px): big numeral (44px/800 gold) → h3 → description. The 4th card is emerald with ivory/pearl text.

### 3.9 Why us (`components/home/WhyUsSection.tsx`)
- Header row: eyebrow + h2 left, intro paragraph right (max 420px).
- 4 white cards (1px border, radius 24px, padding 32px): 52px mint icon chip with a 24px stroke icon (user, globe, compass, infinity) → h3 → text.

### 3.10 Testimonials (`components/home/Testimonials.tsx` — client component)
- Rounded 36px emerald panel, padding `64px clamp(24px,5vw,72px)`, two columns.
- Left: eyebrow "Client stories", h2 "What Restaurant Owners Say", prev/next buttons (52px).
- Right: glass card (`rgba(251,248,241,0.06)`, gold 0.3 border, radius 28px, padding 40px): 5 gold stars (`role="img" aria-label="5 out of 5 stars"`) → quote (24px/500 ivory) → name (700) + business · location (14px gold) → 3 progress dots.
- Testimonials are **placeholders**; render them but keep `isPlaceholder` so they can be hidden in production until real quotes arrive.
- No autoplay here (manual only).

### 3.11 FAQ (`components/home/FaqSection.tsx`)
- Two columns: left (eyebrow, h2 "Questions, Answered.", contact line with tel/mailto links); right accordion.
- Use native `<details>/<summary>` (works without JS, SEO friendly). Each item: white, 1px border, radius 20px, padding 0 24px; summary 17px/700 emerald with a 34px sand "+" chip that rotates 45° and turns emerald when open. First item open by default.
- Output **FAQPage JSON-LD** from the same `faqs` data.

### 3.12 Contact (`components/home/ContactSection.tsx` + `ContactForm.tsx` client)
- Rounded 36px panel; background image (`dining-room-warm`) with `rgba(8,36,26,0.88)` overlay.
- Left: h2 (Jakarta 800, `clamp(34px,4vw,56px)`, ivory), lead line, 3 contact rows (40px gold-tinted icon squares: phone, email, map pin).
- Right: ivory form card (radius 28px, padding 36px): title "Tell us about your restaurant", fields Full name, Email, Phone, City & state (2-col grid ≥ 640px), textarea "Cuisine, seating and target opening date", full-width primary submit.
- Inputs: height 52px, radius 14px, border `--border-input`, focus ring `2px solid --gold`. Real `<label>`s, `autocomplete` attributes, inline errors, success state.
- Submit via a **Server Action** with Zod validation + honeypot field + basic rate limit. Email delivery is a TODO (e.g. Resend) behind env vars — do not hard-code keys.

### 3.13 Footer (`components/layout/Footer.tsx`)
- Outer padding `0 24px 24px`; inner rounded 32px card, bg `--emerald-footer`, padding `64px clamp(24px,4vw,56px) 28px`.
- Row (wraps): Brand column (gold logo 40px, promise line, 3 social icon buttons 42px — hide any without a URL) · Services links · Company links · Contact (phone, email, address, hours in gold).
- Bottom bar: © year + legal name · Privacy Policy · Terms of Service · Back to top ↑.
- Link colour pearl, headings 13px/700 uppercase gold.

---

## 4. SEO, performance & accessibility requirements

- One `<h1>` (hero slide 1). Logical h2/h3 order.
- `app/layout.tsx` metadata: title template `%s | Karen Hospitality`, default title "Karen Hospitality — Restaurant Opening Partner in Chicago, Illinois, Indiana & New Jersey", description from `site.description`, `metadataBase`, canonical, Open Graph + Twitter (uses `app/opengraph-image.jpg`), `icons` from `app/icon.png` / `app/apple-icon.png`.
- JSON-LD: `ProfessionalService` (or `LocalBusiness`) with name, legalName, url, logo, telephone, email, address, areaServed, foundingDate, openingHours; `WebSite`; `FAQPage`.
- `app/sitemap.ts` and `app/robots.ts`.
- `next/image` everywhere with correct `sizes`; hero slide 1 image preloaded; all others lazy. Images are already WebP and sized.
- No carousel/animation libraries — CSS + a small hook. Keep client JS minimal (Server Components by default).
- Targets: Lighthouse mobile ≥ 95 Performance, 100 Accessibility, 100 Best Practices, 100 SEO; CLS < 0.05.
- WCAG 2.2 AA contrast, visible focus rings (`outline: 2px solid var(--gold); outline-offset: 2px`), skip-to-content link, keyboard-operable slider/menu/accordion, `prefers-reduced-motion` respected.

## 5. Placeholders the client still owes

- Real testimonials (3), production domain, social profile URLs, confirmed hours/time zone, Privacy Policy and Terms pages, own project photos to replace the Unsplash stock images (see `CREDITS.md`).
