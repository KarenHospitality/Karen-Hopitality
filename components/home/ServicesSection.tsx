import Image from "next/image";
import { ServiceCard } from "@/components/home/ServiceCard";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesCtaCard } from "@/data/services";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-[72px] pb-12 md:pt-[112px] md:pb-16"
    >
      <Container className="flex flex-col gap-11">
        <SectionHeading
          id="services-heading"
          eyebrow="What we do"
          heading="Eight Services."
          accent="One Trusted Team."
          intro="For new openings and established restaurants. Pick one service, or let us handle them all."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}

          <a
            href={servicesCtaCard.href}
            className="flex min-h-[300px] flex-col justify-between gap-6 rounded-[22px] bg-emerald px-7 py-8 no-underline transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
          >
            <Image
              src="/brand/crest-gold.png"
              alt=""
              width={64}
              height={56}
              className="h-auto w-16"
            />
            <span className="font-accent text-[30px] font-medium italic leading-[1.2] text-ivory">
              {servicesCtaCard.text}
            </span>
            <span className="font-semibold text-gold">
              {servicesCtaCard.linkLabel}
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
