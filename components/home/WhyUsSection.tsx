import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/sections";

export function WhyUsSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-[72px] md:py-[112px]"
    >
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="about-heading"
          eyebrow={whyUs.eyebrow}
          heading={whyUs.heading}
          intro={whyUs.intro}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-3 rounded-[24px] border border-border bg-white p-8 transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-mint text-emerald">
                <Icon name={feature.icon} size={24} />
              </span>
              <h3 className="m-0 mt-1 text-[19px] font-bold leading-[1.3] text-emerald">
                {feature.title}
              </h3>
              <p className="m-0 text-[15px] text-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
