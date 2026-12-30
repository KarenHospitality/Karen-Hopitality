// Shared content types for the Karen Hospitality homepage.
// Data lives in /data and is rendered by components in /components.

export type NavLink = { label: string; href: string };

export type HeroSlide = {
  id: string;
  eyebrow: string;
  /** Only the first slide renders as <h1>; the rest render as <h2>. */
  heading: string;
  description: string;
  image: { src: string; alt: string; objectPosition?: string };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export type Service = {
  number: string; // "01"
  slug: string;
  title: string;
  shortDescription: string;
  image: { src: string; alt: string; objectPosition?: string };
  href: string;
  /** Full list from the Service List PDF — for future service detail pages. */
  includes: string[];
};

export type Step = { number: string; title: string; description: string };

export type Feature = {
  icon: "user" | "globe" | "compass" | "infinity";
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  business: string;
  location: string;
  rating: number;
  isPlaceholder: boolean;
};

export type Faq = { question: string; answer: string };

export type FooterColumn = { title: string; links: NavLink[] };
