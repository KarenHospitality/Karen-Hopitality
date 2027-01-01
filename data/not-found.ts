export type PopularPageLink = {
  title: string;
  description: string;
  href: string;
};

export const notFoundContent = {
  eyebrow: "Error 404 · Page not found",
  heading: "This Table Isn’t Set",
  description:
    "The page you’re looking for has moved or no longer exists. Let us show you back to the right place.",
  primaryCta: { label: "Back to Home", href: "/" },
  secondaryCta: { label: "Explore Services", href: "/services" },
  search: {
    label: "Search the site",
    placeholder: "Search services, chefs, training…",
    buttonLabel: "Search",
    action: "https://www.google.com/search",
    siteDomain: "karenhospitality.com",
  },
  popular: {
    eyebrow: "Popular pages",
    heading: "Where Would You Like To Go?",
    links: [
      {
        title: "Our Services",
        description: "Eight services for new and established restaurants",
        href: "/services",
      },
      {
        title: "Chefs from India",
        description: "Specialist chefs with O-1 / O-2 coordination",
        href: "/services/chef-recruitment-from-india",
      },
      {
        title: "Chef & Staff Training",
        description: "Kitchen, service, bar and hygiene training",
        href: "/services/chef-staff-training",
      },
      {
        title: "Contact Us",
        description: "Book a consultation with our team",
        href: "/contact-us",
      },
    ] satisfies PopularPageLink[],
  },
};
