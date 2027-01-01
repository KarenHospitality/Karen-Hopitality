import type { Service } from "@/types/content";

// Source: Karen Hospitality – Homepage Content (Option F). `includes` is for future /services/[slug] pages.
export const services: Service[] = [
  {
    number: "01",
    slug: "restaurant-staffing",
    title: "Complete Restaurant Staffing",
    shortDescription:
      "Kitchen and front-of-house teams for new openings, open vacancies and growing restaurants.",
    image: {
      src: "/images/2026/12/05-service-01-restaurant-staffing.webp",
      alt: "Uniformed restaurant chefs and kitchen leadership team ready for service",
      objectPosition: "center 60%",
    },
    href: "#contact",
    includes: [
      "Executive Chefs, Head Chefs and Sous Chefs",
      "Specialty cuisine chefs, line cooks, prep cooks and pastry chefs",
      "Hosts, servers and waitstaff",
      "Bartenders and baristas",
      "Runners, bussers and dishwashers",
      "Restaurant managers, supervisors and support staff",
    ],
  },
  {
    number: "02",
    slug: "equipment-and-supplies",
    title: "Equipment, Utensils & Supplies",
    shortDescription:
      "Equip a new kitchen, upgrade what you have, or restock on a regular basis.",
    image: {
      src: "/images/2026/12/06-service-02-equipment-supplies.webp",
      alt: "Commercial restaurant kitchen stainless steel equipment, utensils and prep stations",
      objectPosition: "center center",
    },
    href: "#contact",
    includes: [
      "Cookware, cutlery and smallwares",
      "Plates, bowls, serving dishes and glassware",
      "Storage containers and service equipment",
      "Napkins, linens and tablecloths",
      "Cleaning and sanitation supplies",
    ],
  },
  {
    number: "03",
    slug: "furniture-and-dining-setup",
    title: "Furniture & Dining Setup",
    shortDescription:
      "Furniture and layouts for new dining rooms and refreshes of existing ones.",
    image: {
      src: "/images/2027/01/furniture-dining-setup.webp",
      alt: "Luxury restaurant dining room with round tables, upholstered chairs, greenery chandeliers and skyline windows",
      objectPosition: "center 65%",
    },
    href: "#contact",
    includes: [
      "Dining tables, chairs and bar stools",
      "Host stands and service stations",
      "Outdoor and patio furniture",
      "Table settings and décor accents",
    ],
  },
  {
    number: "04",
    slug: "architecture-design-vastu",
    title: "Architecture, Design & Vastu",
    shortDescription:
      "Architects, designers and Vastu guidance for build-outs and renovations.",
    image: {
      src: "/images/2026/12/08-service-04-architecture-design-vastu.webp",
      alt: "Architectural restaurant interior with planned spatial layout, pendant lighting and Vastu harmony",
      objectPosition: "center 40%",
    },
    href: "#contact",
    includes: [
      "Architectural and space planning",
      "Dining-area and kitchen layouts",
      "Interior design and ambience",
      "Fit-out vendor coordination",
      "Vastu consultation",
    ],
  },
  {
    number: "05",
    slug: "menu-planning-and-design",
    title: "Menu Planning & Design",
    shortDescription:
      "New and refreshed food, beverage and bar menus that are easy to order from.",
    image: {
      src: "/images/2027/01/menu-planning-design.webp",
      alt: "Open printed restaurant menu featuring Starters and Mains on dark slate with a gold pen and linen napkin",
      objectPosition: "center center",
    },
    href: "#contact",
    includes: [
      "Menu structure and item organization",
      "Layout and on-brand presentation",
      "Menu wording and content",
    ],
  },
  {
    number: "06",
    slug: "chef-and-staff-training",
    title: "Chef & Staff Training",
    shortDescription:
      "Kitchen, service, bar and hygiene training for new teams and existing staff.",
    image: {
      src: "/images/2026/12/10-service-06-chef-staff-training.webp",
      alt: "Chef and hospitality staff participating in hands-on kitchen and service training",
      objectPosition: "center 40%",
    },
    href: "#contact",
    includes: [
      "Recipe and kitchen workflow training",
      "Table service and hospitality standards",
      "Bar and drink preparation training",
      "Food safety and hygiene protocols",
    ],
  },
  {
    number: "07",
    slug: "opening-and-ongoing-support",
    title: "Opening & Ongoing Support",
    shortDescription:
      "Openings, relaunches and day-to-day support as your restaurant grows.",
    image: {
      src: "/images/2026/12/11-service-07-opening-ongoing-support.webp",
      alt: "Restaurant host, chef and management team ready for opening day and ongoing operations",
      objectPosition: "center 30%",
    },
    href: "#contact",
    includes: [
      "Pre-opening hiring timelines",
      "Onboarding and service training",
      "Uniform and presentation standards",
      "Soft-opening and launch-day planning",
      "Ongoing staffing and supplies",
    ],
  },
];

// 8th card in the services grid (dark emerald).
export const servicesCtaCard = {
  text: "Not sure where to start? Tell us about your restaurant.",
  linkLabel: "See all services →",
  href: "#contact",
};
