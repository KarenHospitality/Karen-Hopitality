import type { NavLink } from "@/types/content";

// Single source of truth for company facts (used in header, footer, contact, JSON-LD and metadata).
// Source: Karen Hospitality Company Deck + Homepage Content (Option F).
export const site = {
  name: "Karen Hospitality",
  legalName: "Karen Hospitality LLC",
  tagline: "Endless Hospitality Solutions",
  promise: "One team. Every detail. From concept to opening, and beyond.",
  footerDescription:
    "One team. Every detail. From concept to opening, and beyond. Staffing, sourcing, design, training and support for new and established restaurants across the US.",
  description:
    "Staffing, chefs from India, equipment, design & Vastu, menus and training for new and established restaurants in Chicago, the Midwest and beyond.",
  // TODO: replace with the production domain before launch.
  url: "https://www.karenhospitality.com",
  founded: "2021",
  phone: "+1 224-571-7599",
  phoneHref: "tel:+12245717599",
  email: "info@karenhospitality.com",
  address: {
    street: "3400 W. Stonegate Blvd, Ste 101",
    city: "Arlington Heights",
    region: "IL",
    postalCode: "60005",
    country: "US",
  },
  hours: "Mon – Fri · 9 AM – 6 PM CST",
  areasServed: [
    "Chicago",
    "Illinois",
    "Indiana",
    "New Jersey",
    "Wisconsin",
    "Michigan",
    "Iowa",
    "Missouri",
    "Kentucky",
  ],
  utilityBarText:
    "Head office · Arlington Heights, IL · Serving new & established restaurants across the Midwest and beyond",
  // TODO: add real profile URLs. Hide an icon if its URL is empty.
  social: {
    linkedin: "",
    instagram: "",
    facebook: "",
  },
} as const;

export const mainNav: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Chefs from India", href: "#chefs" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact-us" },
];

export const primaryCta = { label: "Request a Consultation", href: "#contact" };

export const marqueeItems = [
  "Restaurant Staffing",
  "Chefs from India",
  "Equipment & Supplies",
  "Furniture & Dining Setup",
  "Design & Vastu",
  "Menu Planning",
  "Chef & Staff Training",
  "Opening & Ongoing Support",
];
