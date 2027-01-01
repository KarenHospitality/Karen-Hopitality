import { FaqAccordion } from "@/components/home/FaqAccordion";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faqs } from "@/data/sections";
import { site } from "@/data/site";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="pb-[72px] md:pb-[112px]"
    >
      <Container className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4 lg:sticky lg:top-28">
          <Eyebrow>FAQ</Eyebrow>
          <h2
            id="faq-heading"
            className="m-0 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-emerald"
          >
            Questions, Answered.
          </h2>
          <p className="m-0 text-text-muted">
            Can’t find what you need? Call{" "}
            <a
              href={site.phoneHref}
              className="font-semibold text-emerald underline underline-offset-4 transition-colors hover:text-gold-antique"
            >
              {site.phone}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-emerald underline underline-offset-4 transition-colors hover:text-gold-antique"
            >
              {site.email}
            </a>
            .
          </p>
        </div>

        <FaqAccordion items={faqs} />
      </Container>
    </section>
  );
}
