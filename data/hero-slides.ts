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
      src: "/images/2026/12/01-hero-slide-1-hospitality-team.webp",
      alt: "Indian hospitality team in emerald attire welcoming restaurant guests with namaste",
      objectPosition: "center 25%",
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
      src: "/images/2026/12/02-hero-slide-2-staff-training.webp",
      alt: "Restaurant chef and front-of-house team training together in the kitchen",
      objectPosition: "center 35%",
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
      src: "/images/2026/12/03-hero-slide-3-chef-from-india.webp",
      alt: "Specialist Indian chefs plating dishes in a US restaurant kitchen with O-1 and O-2 visa coordination",
      objectPosition: "center 40%",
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
      src: "/images/2026/12/04-hero-slide-4-dining-room.webp",
      alt: "Designed restaurant dining room with modern seating, warm lighting and table settings",
      objectPosition: "center 55%",
    },
    primaryCta: { label: "Request a Consultation", href: "#contact" },
    secondaryCta: { label: "Explore Services", href: "#services" },
  },
];
