import type { Faq, Step } from "@/types/content";

export const contactPageContent = {
  hero: {
    breadcrumb: "Contact",
    heading: "Contact Karen Hospitality",
    description:
      "For new openings and established restaurants. Call, email, visit or send us your details.",
    image: "/images/2026/12/01-hero-slide-1-hospitality-team.webp",
  },
  cards: {
    call: {
      eyebrow: "Call us",
      note: "Talk to our team directly",
    },
    email: {
      eyebrow: "Email us",
      note: "Send details and documents",
    },
    visit: {
      eyebrow: "Visit our office",
      note: "By appointment",
    },
    hours: {
      eyebrow: "Office hours",
      note: "Closed weekends and US holidays",
    },
  },
  formSection: {
    eyebrow: "Request a consultation",
    heading: "Tell Us What You Need",
    formTitle: "Your details",
    restaurantStages: [
      "New opening",
      "Established restaurant",
      "Not sure yet",
    ],
    serviceOptions: [
      "Restaurant Staffing",
      "Chefs from India",
      "Equipment & Supplies",
      "Furniture & Dining",
      "Design & Vastu",
      "Menu Planning",
      "Staff Training",
      "Opening Support",
    ],
    consentText: "I agree to be contacted about my enquiry and accept the",
    responseNote: "We reply within one business day.",
  },
  sidebar: {
    image: {
      src: "/images/2026/12/10-service-06-chef-staff-training.webp",
      alt: "Chef and hospitality team during restaurant training",
    },
    nextHeading: "What happens next",
    steps: [
      {
        number: "1",
        title: "We review your details",
        description: "Usually within one business day.",
      },
      {
        number: "2",
        title: "We schedule a consultation",
        description: "A call or meeting to understand your restaurant.",
      },
      {
        number: "3",
        title: "You receive a tailored proposal",
        description:
          "Recommended services, timelines and commercial details.",
      },
    ] satisfies Step[],
    areasHeading: "Areas we serve",
  },
  faqSection: {
    eyebrow: "FAQ",
    heading: "Before You Reach Out",
    faqs: [
      {
        question: "How quickly will you respond?",
        answer:
          "We review every enquiry and usually reply within one business day.",
      },
      {
        question: "Do you work with established restaurants, or only new openings?",
        answer:
          "Both. We support new restaurant openings from concept to launch, as well as established restaurants needing staffing, chef recruitment, equipment upgrades, menu refreshes, or staff training.",
      },
      {
        question: "Can I visit your office?",
        answer:
          "Yes, our head office in Arlington Heights, Illinois is open by appointment Monday through Friday, 9 AM to 6 PM CST. Please call or submit a consultation request first to schedule a time.",
      },
      {
        question: "Which areas do you serve?",
        answer:
          "We support restaurants across Chicago, Illinois, Indiana, New Jersey, Wisconsin, Michigan, Iowa, Missouri and Kentucky, and can discuss projects elsewhere in the United States.",
      },
      {
        question: "I’m a chef or hospitality professional. How do I apply?",
        answer:
          "You can email your résumé and contact details to info@karenhospitality.com or reach out via our consultation form, and our recruitment team will review your profile.",
      },
    ] satisfies Faq[],
  },
};
