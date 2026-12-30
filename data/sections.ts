import type {
  Faq,
  Feature,
  FooterColumn,
  Step,
  Testimonial,
} from "@/types/content";

// ---------- Chef recruitment from India ----------
export const chefRecruitment = {
  eyebrow: "India → USA",
  heading: "Bring An Authentic Chef From India To Your Restaurant.",
  intro:
    "For new openings and established kitchens alike, we find the right chef or specialist team in India and coordinate the O-1 / O-2 process end to end.",
  image: {
    src: "/images/2026/12/12-chef-from-india-section.webp",
    alt: "Specialist Indian chef plating a dish in a US restaurant kitchen with Indian and US flags and O-1 / O-2 visa approval",
  },
  steps: [
    {
      number: "1",
      title: "Talent search",
      description: "Shortlisting chefs and culinary specialists in India",
    },
    {
      number: "2",
      title: "Candidate profiles",
      description: "Experience details and supporting documents, organized",
    },
    {
      number: "3",
      title: "O-1 / O-2 coordination",
      description: "With the employer and qualified US immigration counsel",
    },
    {
      number: "4",
      title: "Process management",
      description: "Communication and document collection throughout",
    },
  ] satisfies Step[],
  // Legal disclaimer from the company deck — must stay on the page, unedited in meaning.
  disclaimer:
    "Visa eligibility, petition strategy and legal filings are handled by qualified US immigration counsel. Karen Hospitality assists with recruitment, coordination and documents; approval rests solely with US government authorities.",
};

// ---------- Process ----------
export const processSection = {
  eyebrow: "How it works",
  heading: "Four Steps From First Call To Results",
  steps: [
    {
      number: "01",
      title: "Understand your restaurant",
      description:
        "Concept, cuisine, location, capacity and timeline, for a new opening or an existing business.",
    },
    {
      number: "02",
      title: "Identify your needs",
      description:
        "Staffing, training, equipment, furniture, design, menu, Vastu and other essentials.",
    },
    {
      number: "03",
      title: "Prepare a tailored proposal",
      description:
        "Recommended services, estimated timelines and commercial details.",
    },
    {
      number: "04",
      title: "Deliver and support",
      description:
        "Coordinating professionals and suppliers through launch, upgrades and beyond.",
    },
  ] satisfies Step[],
};

// ---------- Why us ----------
export const whyUs = {
  eyebrow: "Why Karen Hospitality",
  heading: "One Team. Every Detail.",
  intro:
    "Since 2021, Karen Hospitality has helped restaurant owners open their doors and grow established businesses.",
  features: [
    {
      icon: "user",
      title: "One point of contact",
      description:
        "Staffing, sourcing, design and launch coordinated by one team, not a dozen vendors.",
    },
    {
      icon: "globe",
      title: "A bridge between India and the US",
      description:
        "Access to specialist chefs from India, with recruitment and visa coordination handled.",
    },
    {
      icon: "compass",
      title: "Cultural & Vastu know-how",
      description:
        "Spaces and menus planned with the traditions your concept is built on.",
    },
    {
      icon: "infinity",
      title: "New and established restaurants",
      description:
        "Support for openings, relaunches, upgrades and day-to-day needs.",
    },
  ] satisfies Feature[],
};

// ---------- Testimonials (SAMPLES — replace with real, client-approved quotes before launch) ----------
export const testimonials: Testimonial[] = [
  {
    quote:
      "Karen Hospitality found our kitchen and front-of-house team well ahead of opening day. The whole launch felt organized from the first week.",
    name: "Restaurant owner",
    role: "",
    business: "New opening",
    location: "Indiana",
    rating: 5,
    isPlaceholder: true,
  },
  {
    quote:
      "After years in business we needed a refresh. They sourced new furniture and tableware and helped us update our menu without slowing service.",
    name: "Owner, family restaurant",
    role: "",
    business: "Established business",
    location: "Chicago",
    rating: 5,
    isPlaceholder: true,
  },
  {
    quote:
      "They guided us through recruiting a specialist chef from India and kept every step of the process clear and on schedule.",
    name: "General manager",
    role: "",
    business: "Indian restaurant",
    location: "New Jersey",
    rating: 5,
    isPlaceholder: true,
  },
];

// ---------- FAQ (also output as FAQPage JSON-LD) ----------
export const faqs: Faq[] = [
  {
    question: "What does Karen Hospitality do?",
    answer:
      "We support restaurant owners at every stage, whether you are opening a new restaurant or growing an established one. Our eight services cover staffing, chef recruitment from India, equipment and supplies, furniture, architecture and Vastu, menu planning, training, and opening and ongoing support.",
  },
  {
    question: "Do you work with established restaurants, or only new openings?",
    answer:
      "Both. We help new restaurants open their doors, and established restaurants with open vacancies, equipment upgrades, dining-room refreshes, renovations, menu updates, staff training and relaunches.",
  },
  {
    question: "Can I hire you for just one service?",
    answer:
      "Yes. Pick one service, or let us handle them all. Your proposal only includes what your restaurant needs.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "Our head office is in Arlington Heights, Illinois. We support restaurants across Chicago, Illinois, Indiana, New Jersey, Wisconsin, Michigan, Iowa, Missouri and Kentucky, and can discuss projects elsewhere in the United States.",
  },
  {
    question: "Can you help us bring a chef from India?",
    answer:
      "Yes, for new and existing restaurants. We shortlist chefs in India, organize their documents and coordinate the O-1 / O-2 process with you and qualified US immigration counsel. Visa eligibility and legal filings are handled by that counsel, and approval rests solely with US government authorities.",
  },
  {
    question: "Do you train our chefs and staff?",
    answer:
      "Yes. We train kitchen, front-of-house and bar teams in recipes and workflow, table service, drink preparation, food safety and hospitality standards, with refresher sessions for new hires and existing staff.",
  },
  {
    question: "Do you offer Vastu consultation?",
    answer:
      "Yes. Vastu guidance for new and existing restaurant spaces is part of our architecture, design and Vastu service.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a consultation. We learn about your restaurant, identify your needs and prepare a tailored proposal with recommended services, estimated timelines and commercial details.",
  },
];

// ---------- Mid-page CTA band ----------
export const ctaBand = {
  heading: "Opening Or Growing? Let’s Plan It Together.",
  description:
    "One conversation to map your staffing, training, equipment, design and next steps.",
};

// ---------- Contact ----------
export const contactSection = {
  heading: "Let’s Grow Your Restaurant Together.",
  description:
    "Book a consultation for your new opening or established restaurant, and receive a tailored service proposal.",
  formTitle: "Tell us about your restaurant",
  backgroundImage: "/images/2026/12/13-contact-section-background.webp",
};

// ---------- Footer ----------
export const footerColumns: FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Restaurant Staffing", href: "#services" },
      { label: "Chef Recruitment from India", href: "#chefs" },
      { label: "Equipment, Utensils & Supplies", href: "#services" },
      { label: "Furniture & Dining Setup", href: "#services" },
      { label: "Architecture, Design & Vastu", href: "#services" },
      { label: "Menu Planning & Design", href: "#services" },
      { label: "Chef & Staff Training", href: "#services" },
      { label: "Opening & Ongoing Support", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "How It Works", href: "#process" },
      { label: "Client Stories", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];
