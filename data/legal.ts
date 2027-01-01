export type LegalBlock =
  | { type: "paragraph"; text: string }
  | {
      type: "lead-paragraph";
      lead: string;
      text: string;
    }
  | {
      type: "list";
      items: Array<{ lead?: string; text: string }>;
    };

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalPageContent = {
  slug: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  lastUpdated: string;
  readTime: string;
  crossLink: { label: string; href: string };
  disclaimer: string;
  sections: LegalSection[];
};

export const privacyPolicyContent: LegalPageContent = {
  slug: "/privacy-policy",
  breadcrumbLabel: "Privacy Policy",
  title: "Privacy Policy",
  description:
    "This Privacy Policy explains what personal information Karen Hospitality LLC collects, how we use and share it, and the choices you have. We do not sell your personal information.",
  lastUpdated: "Last updated: January 1, 2027",
  readTime: "13 sections · approx. 4 min read",
  crossLink: {
    label: "Read our Terms & Conditions",
    href: "/terms-and-conditions",
  },
  disclaimer:
    "This page is provided for general information and does not constitute legal advice.",
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Who we are",
      blocks: [
        {
          type: "paragraph",
          text: "Karen Hospitality LLC (“Karen Hospitality”, “we”, “us”) supports new and established restaurants across the United States. Our head office is at 3400 W. Stonegate Blvd, Ste 101, Arlington Heights, IL 60005. This policy applies to www.karenhospitality.com, our consultation forms, and the information we handle when providing our services.",
        },
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "Information we collect",
      blocks: [
        {
          type: "lead-paragraph",
          lead: "Information you give us.",
          text: "When you request a consultation, contact us or work with us, we may collect your name, email address, phone number, restaurant name, city and state, the services you are interested in, and the details you share in your message.",
        },
        {
          type: "lead-paragraph",
          lead: "Candidate information.",
          text: "If you apply for a role or are referred to us as a candidate, including chefs recruited from India, we may collect your résumé, work history, skills, references, identification and supporting documents needed for recruitment and, where relevant, immigration coordination.",
        },
        {
          type: "lead-paragraph",
          lead: "Information collected automatically.",
          text: "When you visit the Website, we and our service providers may collect technical information such as your IP address, browser type, device, pages viewed and referring website, using cookies and similar technologies.",
        },
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "How we use information",
      blocks: [
        { type: "paragraph", text: "We use personal information to:" },
        {
          type: "list",
          items: [
            { text: "respond to enquiries and prepare consultations and proposals;" },
            { text: "provide, manage and improve our services;" },
            { text: "recruit, screen and introduce candidates to clients;" },
            { text: "coordinate with immigration counsel for chef recruitment from India;" },
            { text: "send service updates and, with your permission, marketing communications;" },
            { text: "understand how the Website is used and improve it;" },
            { text: "protect the Website, prevent fraud and meet legal obligations." },
          ],
        },
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "How we share information",
      blocks: [
        {
          type: "paragraph",
          text: "We share personal information only as needed to run our business and provide our services:",
        },
        {
          type: "list",
          items: [
            {
              lead: "Service providers",
              text: "that host the Website, send email, provide analytics or support our operations, under confidentiality obligations;",
            },
            {
              lead: "Clients and candidates:",
              text: "candidate profiles are shared with prospective employers, and client details with candidates, as part of the recruitment process;",
            },
            {
              lead: "Immigration counsel",
              text: "engaged for O-1 / O-2 matters, with the candidate’s knowledge;",
            },
            {
              lead: "Suppliers and professionals,",
              text: "such as designers or vendors, when needed to deliver a service you requested;",
            },
            {
              lead: "Legal and safety",
              text: "reasons, when required by law or to protect our rights, users or others;",
            },
            {
              lead: "Business transfers,",
              text: "if our business is reorganized, merged or sold.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "We do not sell personal information, and we do not share it for cross-context behavioural advertising.",
        },
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Cookies and analytics",
      blocks: [
        {
          type: "paragraph",
          text: "We use cookies and similar technologies to keep the Website working and to understand how visitors use it (for example, with Google Analytics). You can block or delete cookies in your browser settings; some parts of the Website may not work as intended without them.",
        },
      ],
    },
    {
      id: "section-6",
      number: "06",
      title: "How long we keep information",
      blocks: [
        {
          type: "paragraph",
          text: "We keep personal information only as long as needed for the purposes described here, including to provide services, maintain business records and meet legal, tax and accounting requirements. When it is no longer needed, we delete or anonymize it.",
        },
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "How we protect information",
      blocks: [
        {
          type: "paragraph",
          text: "We use reasonable administrative, technical and physical safeguards to protect personal information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
        },
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Your choices and rights",
      blocks: [
        { type: "paragraph", text: "You can:" },
        {
          type: "list",
          items: [
            { text: "ask us for a copy of, or to correct or delete, the personal information we hold about you;" },
            { text: "opt out of marketing emails at any time using the unsubscribe link or by contacting us;" },
            { text: "withdraw consent where we rely on it." },
          ],
        },
        {
          type: "paragraph",
          text: "Depending on the state where you live, you may have additional rights under state privacy laws. To make a request, email info@karenhospitality.com. We may need to verify your identity before responding, and we will not discriminate against you for exercising your rights.",
        },
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Children’s privacy",
      blocks: [
        {
          type: "paragraph",
          text: "The Website and our services are intended for businesses and adults. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us so we can delete it.",
        },
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "International candidates",
      blocks: [
        {
          type: "paragraph",
          text: "If you are a candidate outside the United States, including in India, your information will be transferred to and processed in the United States, where data protection laws may differ from those in your country. We take reasonable steps to protect it as described in this policy.",
        },
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "Links to other websites",
      blocks: [
        {
          type: "paragraph",
          text: "The Website may link to third-party websites. Their privacy practices are governed by their own policies, not this one.",
        },
      ],
    },
    {
      id: "section-12",
      number: "12",
      title: "Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this Privacy Policy from time to time. The “Last updated” date at the top shows when it last changed. Significant changes will be highlighted on the Website.",
        },
      ],
    },
    {
      id: "section-13",
      number: "13",
      title: "Contact us",
      blocks: [
        {
          type: "paragraph",
          text: "Questions or requests about your privacy? Contact Karen Hospitality LLC: 3400 W. Stonegate Blvd, Ste 101, Arlington Heights, IL 60005 · Phone +1 224-571-7599 · Email info@karenhospitality.com.",
        },
      ],
    },
  ],
};

export const termsContent: LegalPageContent = {
  slug: "/terms-and-conditions",
  breadcrumbLabel: "Terms & Conditions",
  title: "Terms & Conditions",
  description:
    "These Terms & Conditions govern your use of www.karenhospitality.com and explain how our consultations, proposals and services work. Please read them carefully.",
  lastUpdated: "Last updated: January 1, 2027",
  readTime: "18 sections · approx. 5 min read",
  crossLink: {
    label: "Read our Privacy Policy",
    href: "/privacy-policy",
  },
  disclaimer:
    "This page is provided for general information and does not constitute legal advice.",
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Acceptance of these Terms",
      blocks: [
        {
          type: "paragraph",
          text: "By accessing or using www.karenhospitality.com (the “Website”), you agree to these Terms & Conditions (“Terms”). If you do not agree, please do not use the Website.",
        },
        {
          type: "paragraph",
          text: "In these Terms, “Karen Hospitality LLC”, “Karen Hospitality”, “we”, “us” and “our” refer to Karen Hospitality LLC, with its head office at 3400 W. Stonegate Blvd, Ste 101, Arlington Heights, IL 60005. “You” means any visitor to the Website or any client who requests our services.",
        },
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "About Karen Hospitality and our services",
      blocks: [
        {
          type: "paragraph",
          text: "Karen Hospitality supports new and established restaurants with staffing, chef recruitment from India, equipment and supplies, furniture and dining setup, architecture, design and Vastu guidance, menu planning and design, chef and staff training, and opening and ongoing support.",
        },
        {
          type: "paragraph",
          text: "The Website is provided for general information. It does not by itself create a client relationship. Our services are provided only under a written proposal or service agreement signed by both parties.",
        },
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "Use of the Website",
      blocks: [
        {
          type: "paragraph",
          text: "You may use the Website for lawful purposes only. You agree not to:",
        },
        {
          type: "list",
          items: [
            { text: "copy, scrape or republish Website content without our written permission;" },
            { text: "attempt to gain unauthorized access to the Website, its servers or any connected systems;" },
            { text: "submit false, misleading or unlawful information through our forms;" },
            { text: "upload viruses or any code designed to damage or interfere with the Website;" },
            { text: "use the Website in any way that violates applicable laws or the rights of others." },
          ],
        },
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "Consultations, proposals and service agreements",
      blocks: [
        {
          type: "paragraph",
          text: "Consultation requests submitted through the Website are not binding on either party.",
        },
        {
          type: "paragraph",
          text: "Any proposal we prepare, including recommended services, estimated timelines and commercial details, is an estimate based on the information you provide. A proposal becomes binding only when it is accepted in a signed service agreement.",
        },
        {
          type: "paragraph",
          text: "Fees, payment terms, deliverables, timelines, cancellation terms and responsibilities are set out in your service agreement. If your service agreement conflicts with these Terms, the service agreement controls.",
        },
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Recruitment and staffing",
      blocks: [
        {
          type: "paragraph",
          text: "We identify, screen and introduce candidates for your review. You make all final hiring decisions.",
        },
        {
          type: "paragraph",
          text: "As the employer, you are responsible for employment-related obligations, including employment eligibility verification (such as Form I-9), wages, taxes, benefits, workplace safety and compliance with applicable employment laws, unless your service agreement expressly states otherwise.",
        },
        {
          type: "paragraph",
          text: "We take reasonable care in screening candidates, but we cannot guarantee any candidate’s performance, conduct or length of employment.",
        },
      ],
    },
    {
      id: "section-6",
      number: "06",
      title: "Chef recruitment from India and immigration",
      blocks: [
        {
          type: "paragraph",
          text: "Karen Hospitality is not a law firm and does not provide legal or immigration advice.",
        },
        {
          type: "paragraph",
          text: "For O-1 / O-2 matters, we assist with recruitment, coordination and documents. Visa eligibility, petition strategy and legal filings are handled by qualified US immigration counsel engaged for that purpose.",
        },
        {
          type: "paragraph",
          text: "Approval of any visa or petition rests solely with US government authorities. We do not guarantee approval, processing times or outcomes, and government fees and timelines are outside our control.",
        },
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "Third-party suppliers, vendors and professionals",
      blocks: [
        {
          type: "paragraph",
          text: "Some services involve products or work from third parties, such as equipment and furniture suppliers, architects, designers, contractors and immigration counsel.",
        },
        {
          type: "paragraph",
          text: "Third-party products and services are subject to those parties’ own terms and warranties. Licensed professional services, such as architectural or legal work, are provided by the relevant licensed professional.",
        },
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Design, Vastu and menu guidance",
      blocks: [
        {
          type: "paragraph",
          text: "Design, Vastu, menu and training guidance is advisory and based on our experience. Decisions on how to apply it remain yours. We do not guarantee any particular business result, sales level or customer response.",
        },
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Intellectual property",
      blocks: [
        {
          type: "paragraph",
          text: "All Website content, including text, graphics, logos, the Karen Hospitality name and crest, images and layout, is owned by or licensed to Karen Hospitality and protected by copyright and trademark laws. You may view and print pages for personal, non-commercial use. Any other use requires our prior written permission.",
        },
        {
          type: "paragraph",
          text: "Ownership of materials created for you as part of a paid engagement, such as menu designs, is set out in your service agreement.",
        },
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "Accuracy of information",
      blocks: [
        {
          type: "paragraph",
          text: "We aim to keep Website content accurate and up to date, but it may contain errors or become outdated. Service descriptions, examples and testimonials are for general information and are not a promise of specific results.",
        },
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "Links to other websites",
      blocks: [
        {
          type: "paragraph",
          text: "The Website may link to third-party websites. We are not responsible for their content, policies or practices. Visiting them is at your own risk.",
        },
      ],
    },
    {
      id: "section-12",
      number: "12",
      title: "Disclaimer of warranties",
      blocks: [
        {
          type: "paragraph",
          text: "To the fullest extent permitted by law, the Website and its content are provided “as is” and “as available”, without warranties of any kind, express or implied, including implied warranties of merchantability, fitness for a particular purpose and non-infringement.",
        },
      ],
    },
    {
      id: "section-13",
      number: "13",
      title: "Limitation of liability",
      blocks: [
        {
          type: "paragraph",
          text: "To the fullest extent permitted by law, Karen Hospitality will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue or data, arising from your use of the Website.",
        },
        {
          type: "paragraph",
          text: "Our liability for services is limited as set out in your service agreement. Nothing in these Terms limits liability that cannot be limited under applicable law.",
        },
      ],
    },
    {
      id: "section-14",
      number: "14",
      title: "Indemnification",
      blocks: [
        {
          type: "paragraph",
          text: "You agree to indemnify and hold harmless Karen Hospitality and its owners, employees and agents from claims, losses and expenses, including reasonable attorneys’ fees, arising from your misuse of the Website or your breach of these Terms.",
        },
      ],
    },
    {
      id: "section-15",
      number: "15",
      title: "Privacy",
      blocks: [
        {
          type: "paragraph",
          text: "Our Privacy Policy explains how we collect, use and protect personal information. By using the Website, you also agree to our Privacy Policy (/privacy-policy).",
        },
      ],
    },
    {
      id: "section-16",
      number: "16",
      title: "Governing law and disputes",
      blocks: [
        {
          type: "paragraph",
          text: "These Terms are governed by the laws of the State of Illinois, without regard to its conflict-of-law rules. Any dispute relating to the Website or these Terms will be brought in the state or federal courts located in Cook County, Illinois, and you consent to their jurisdiction.",
        },
      ],
    },
    {
      id: "section-17",
      number: "17",
      title: "Changes to these Terms",
      blocks: [
        {
          type: "paragraph",
          text: "We may update these Terms from time to time. The “Last updated” date at the top shows when they last changed. Your continued use of the Website after an update means you accept the revised Terms.",
        },
      ],
    },
    {
      id: "section-18",
      number: "18",
      title: "Contact us",
      blocks: [
        {
          type: "paragraph",
          text: "Questions about these Terms? Contact Karen Hospitality LLC: 3400 W. Stonegate Blvd, Ste 101, Arlington Heights, IL 60005 · Phone +1 224-571-7599 · Email info@karenhospitality.com.",
        },
      ],
    },
  ],
};
