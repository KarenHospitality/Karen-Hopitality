import { ChefRecruitment } from "@/components/home/ChefRecruitment";
import { ContactSection } from "@/components/home/ContactSection";
import { CtaBand } from "@/components/home/CtaBand";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { UtilityBar } from "@/components/layout/UtilityBar";
import {
  buildFaqPageJsonLd,
  buildProfessionalServiceJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

export default function HomePage() {
  const jsonLdScripts = [
    buildProfessionalServiceJsonLd(),
    buildWebSiteJsonLd(),
    buildFaqPageJsonLd(),
  ];

  return (
    <>
      {jsonLdScripts.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <SkipLink />

      {/* 1 & 2. Utility bar, Header & Hero slider */}
      <HeroSlider>
        <UtilityBar />
        <Header />
      </HeroSlider>

      {/* 3. Services marquee strip */}
      <ServicesMarquee />

      <main id="main" className="flex-1">
        {/* 4. Services grid */}
        <ServicesSection />

        {/* 5. Mid-page CTA band */}
        <CtaBand />

        {/* 6. Chef recruitment from India */}
        <ChefRecruitment />

        {/* 7. Process */}
        <ProcessSection />

        {/* 8. Why us */}
        <WhyUsSection />

        {/* 9. Testimonials slider */}
        <Testimonials />

        {/* 10. FAQ accordion */}
        <FaqSection />

        {/* 11. Contact section */}
        <ContactSection />
      </main>

      {/* 12. Footer */}
      <Footer />
    </>
  );
}
