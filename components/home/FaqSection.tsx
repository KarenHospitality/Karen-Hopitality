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

        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group rounded-[20px] border border-border bg-white px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-bold text-emerald [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-sand text-xl text-emerald transition-[transform,background-color,color] duration-200 group-open:rotate-45 group-open:bg-emerald group-open:text-ivory"
                >
                  +
                </span>
              </summary>
              <p className="m-0 pb-5 text-text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
