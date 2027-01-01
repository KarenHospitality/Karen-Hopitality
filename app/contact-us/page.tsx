import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactPageForm } from "@/components/contact/ContactPageForm";
import { CtaBand } from "@/components/home/CtaBand";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { contactPageContent } from "@/data/contact-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Karen Hospitality in Arlington Heights, IL for restaurant staffing, chefs from India, equipment, design & Vastu, menu planning and training.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsPage() {
  const { hero, cards, formSection, sidebar, faqSection } = contactPageContent;
  const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
  const mapQuery = encodeURIComponent(fullAddress);

  return (
    <>
      <SkipLink />

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-deep">
        <Image
          src={hero.image}
          alt=""
          fill
          sizes="100vw"
          preload
          className="object-cover object-[center_25%] opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(8,36,26,0.72)]"
        />

        <UtilityBar />
        <Header />

        <Container className="relative z-10 flex flex-col items-center gap-4 pt-10 pb-24 text-center md:pt-14 md:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-pearl/80">
            <ol className="m-0 flex list-none items-center justify-center gap-2 p-0">
              <li>
                <Link
                  href="/"
                  className="text-pearl/80 no-underline transition-colors hover:text-gold"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-gold">
                {hero.breadcrumb}
              </li>
            </ol>
          </nav>

          <h1 className="m-0 max-w-[780px] font-display text-[clamp(34px,4.8vw,60px)] font-semibold leading-[1.08] tracking-wide uppercase text-ivory text-balance">
            {hero.heading}
          </h1>

          <p className="m-0 max-w-[560px] text-base leading-[1.65] text-pearl sm:text-lg">
            {hero.description}
          </p>
        </Container>
      </section>

      <main id="main" className="flex-1">
        {/* 4 Floating Contact Info Cards */}
        <section aria-label="Contact details" className="relative z-10 -mt-12">
          <Container>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              <a
                href={site.phoneHref}
                className="flex flex-col gap-3 rounded-[22px] border border-border bg-white p-6 no-underline shadow-[0_12px_32px_rgba(14,59,42,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-emerald text-gold">
                  <Icon name="phone" size={18} />
                </span>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-gold-antique">
                  {cards.call.eyebrow}
                </span>
                <strong className="text-base font-bold text-emerald">
                  {site.phone}
                </strong>
                <span className="text-sm text-text-muted">
                  {cards.call.note}
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex flex-col gap-3 rounded-[22px] border border-border bg-white p-6 no-underline shadow-[0_12px_32px_rgba(14,59,42,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-emerald text-gold">
                  <Icon name="mail" size={18} />
                </span>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-gold-antique">
                  {cards.email.eyebrow}
                </span>
                <strong className="break-all text-base font-bold text-emerald">
                  {site.email}
                </strong>
                <span className="text-sm text-text-muted">
                  {cards.email.note}
                </span>
              </a>

              <div className="flex flex-col gap-3 rounded-[22px] border border-border bg-white p-6 shadow-[0_12px_32px_rgba(14,59,42,0.06)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-emerald text-gold">
                  <Icon name="map-pin" size={18} />
                </span>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-gold-antique">
                  {cards.visit.eyebrow}
                </span>
                <strong className="text-base font-bold text-emerald">
                  {fullAddress}
                </strong>
                <span className="text-sm text-text-muted">
                  {cards.visit.note}
                </span>
              </div>

              <div className="flex flex-col gap-3 rounded-[22px] border border-border bg-white p-6 shadow-[0_12px_32px_rgba(14,59,42,0.06)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-emerald text-gold">
                  <Icon name="clock" size={18} />
                </span>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-gold-antique">
                  {cards.hours.eyebrow}
                </span>
                <strong className="text-base font-bold text-emerald">
                  {site.hours}
                </strong>
                <span className="text-sm text-text-muted">
                  {cards.hours.note}
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* Consultation Form + Sidebar */}
        <section
          aria-labelledby="contact-form-heading"
          className="py-14 md:py-20"
        >
          <Container className="flex flex-col gap-10">
            <div className="flex flex-col items-center gap-2.5 text-center">
              <Eyebrow>{formSection.eyebrow}</Eyebrow>
              <h2
                id="contact-form-heading"
                className="m-0 text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-emerald"
              >
                {formSection.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
              <ContactPageForm />

              <aside className="flex flex-col gap-5">
                <div className="relative h-[220px] overflow-hidden rounded-[24px] border border-border">
                  <Image
                    src={sidebar.image.src}
                    alt={sidebar.image.alt}
                    fill
                    sizes="(min-width:1024px) 420px, 100vw"
                    className="object-cover object-[center_35%]"
                  />
                </div>

                <div className="flex flex-col gap-4 rounded-[24px] bg-emerald p-7 text-pearl">
                  <h3 className="m-0 text-xl font-bold text-ivory">
                    {sidebar.nextHeading}
                  </h3>
                  <ol className="m-0 flex list-none flex-col gap-4 p-0">
                    {sidebar.steps.map((step) => (
                      <li key={step.number} className="flex gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-emerald-deep">
                          {step.number}
                        </span>
                        <span className="text-sm leading-relaxed">
                          <strong className="font-semibold text-ivory">
                            {step.title}
                          </strong>
                          <br />
                          {step.description}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col gap-3 rounded-[24px] bg-sand p-7">
                  <h3 className="m-0 text-lg font-bold text-emerald">
                    {sidebar.areasHeading}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {site.areasServed.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* Map Embed */}
        <section aria-label="Office location map" className="pb-14 md:pb-20">
          <Container>
            <div className="overflow-hidden rounded-[28px] border border-border bg-sand">
              <iframe
                title={`Google Map — ${fullAddress}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[300px] w-full border-0 sm:h-[360px]"
              />
            </div>
          </Container>
        </section>

        {/* FAQ Accordion */}
        <section
          aria-labelledby="contact-faq-heading"
          className="pb-16 md:pb-24"
        >
          <Container className="flex flex-wrap items-start gap-x-16 gap-y-10">
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4 lg:sticky lg:top-28">
              <Eyebrow>{faqSection.eyebrow}</Eyebrow>
              <h2
                id="contact-faq-heading"
                className="m-0 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-emerald"
              >
                {faqSection.heading}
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

            <FaqAccordion items={faqSection.faqs} />
          </Container>
        </section>

        <CtaBand hashPrefix="/" />
      </main>

      <Footer hashPrefix="/" />
    </>
  );
}
