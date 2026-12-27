import type { HeroSlide } from "@/types/content";

// Hero banner: 4 slides, auto-advance every 6 s.
export const HERO_INTERVAL_MS = 6000;

export const heroSlides: HeroSlide[] = [
  {
    id: "concept-to-opening",
    eyebrow: "For new openings & established restaurants",
    heading: "Your Partner At Every Stage Of Your Restaurant",
    description:
      "Staffing, chefs from India, equipment, design, menus and training, coordinated by one team, whether you are opening your doors or growing an established business.",
    image: {
      src: "/images/dining-room-warm.webp",
      alt: "Finished restaurant dining room with warm pendant lighting",
    },
    primaryCta: { label: "Request a Consultation", href: "#contact" },
    secondaryCta: { label: "Explore Services", href: "#services" },
  },
  {
    id: "staffing",
    eyebrow: "Restaurant staffing & training",
    heading: "The Right Team, For Opening Day And Every Day After",
    description:
      "Kitchen and front-of-house teams recruited and trained around your concept, for new openings, open vacancies and growing restaurants.",
    image: {
      src: "/images/kitchen-team.webp",
      alt: "Restaurant kitchen team preparing for service",
    },
    primaryCta: { label: "Request a Consultation", href: "#contact" },
    secondaryCta: { label: "Staffing Services", href: "#services" },
  },
  {
    id: "chefs-from-india",
    eyebrow: "Chef recruitment from India",
    heading: "Authentic Chefs From India, For New And Existing Kitchens",
    description:
      "Bring a specialist chef or team from India to your restaurant, with the O-1 / O-2 process coordinated end to end alongside qualified US immigration counsel.",
    image: {
      src: "/images/chef-flame.webp",
      alt: "Chef cooking over a flame in a restaurant kitchen",
    },
    primaryCta: { label: "Request a Consultation", href: "#contact" },
    secondaryCta: { label: "How It Works", href: "#chefs" },
  },
  {
    id: "dining-room",
    eyebrow: "Build-outs, refreshes & Vastu",
    heading: "Open A New Space Or Refresh The One You Have",
    description:
      "Design, Vastu, furniture, equipment and tableware for new build-outs, renovations and upgrades, sourced and coordinated by one partner.",
    image: {
      src: "/images/dining-greenery.webp",
      alt: "Restaurant dining room with greenery and warm light",
    },
    primaryCta: { label: "Request a Consultation", href: "#contact" },
    secondaryCta: { label: "Explore Services", href: "#services" },
  },
];
