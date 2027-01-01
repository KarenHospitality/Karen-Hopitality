import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Icon } from "@/components/ui/Icon";
import type { LegalPageContent } from "@/data/legal";
import { site } from "@/data/site";

type LegalPageLayoutProps = {
  content: LegalPageContent;
};

export function LegalPageLayout({ content }: LegalPageLayoutProps) {
  return (
    <>
      <SkipLink />

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-deep">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        >
          <defs>
            <pattern
              id="legal-infinity"
              width="96"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M48 36c-6-8-20-8-20 0s14 8 20 0 20-8 20 0-14 8-20 0z"
                fill="none"
                stroke="#C9A45C"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#legal-infinity)" />
        </svg>

        <UtilityBar />
        <Header />

        <Container className="relative z-10 flex flex-col gap-5 pt-10 pb-14 md:pt-14 md:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-pearl/80">
            <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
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
                {content.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <h1 className="m-0 font-display text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.08] tracking-wide uppercase text-ivory">
            {content.title}
          </h1>

          <p className="m-0 max-w-[660px] text-base leading-[1.65] text-pearl sm:text-lg">
            {content.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <span className="inline-flex items-center rounded-full border border-gold/30 bg-[rgba(251,248,241,0.06)] px-4 py-1.5 text-xs font-medium text-pearl">
              {content.lastUpdated}
            </span>
            <span className="inline-flex items-center rounded-full border border-gold/30 bg-[rgba(251,248,241,0.06)] px-4 py-1.5 text-xs font-medium text-pearl">
              {content.readTime}
            </span>
          </div>
        </Container>
      </section>

      {/* Body */}
      <main id="main" className="flex-1 py-12 md:py-16">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
          {/* Left sticky sidebar */}
          <aside
            aria-label="Page navigation"
            className="flex flex-col gap-5 lg:sticky lg:top-28"
          >
            <nav
              aria-label="On this page"
              className="rounded-[22px] border border-border bg-white p-6"
            >
              <h2 className="m-0 mb-3 text-xs font-bold tracking-[0.14em] uppercase text-gold-antique">
                On this page
              </h2>
              <ol className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
                {content.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2.5 rounded-lg py-1.5 text-text-muted no-underline transition-colors hover:text-emerald"
                    >
                      <span className="shrink-0 text-xs font-bold text-gold-antique">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="flex flex-col gap-3 rounded-[22px] bg-emerald p-6 text-pearl">
              <Image
                src="/brand/crest-gold.png"
                alt=""
                width={44}
                height={38}
                className="h-auto w-11"
              />
              <h2 className="m-0 text-lg font-bold text-ivory">
                Questions about this page?
              </h2>
              <p className="m-0 text-sm text-pearl/90">
                Our team is happy to help.
              </p>
              <div className="flex flex-col gap-1.5 pt-1 text-sm font-semibold">
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-gold no-underline hover:underline"
                >
                  {site.email}
                </a>
                <a
                  href={site.phoneHref}
                  className="text-ivory no-underline hover:text-gold"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            <Link
              href={content.crossLink.href}
              className="flex min-h-[52px] items-center justify-between gap-3 rounded-[18px] border border-border bg-sand/70 px-5 py-3.5 text-sm font-semibold text-emerald no-underline transition-colors hover:border-gold hover:bg-sand"
            >
              <span>{content.crossLink.label}</span>
              <Icon name="arrow-right" size={16} className="text-gold-antique" />
            </Link>
          </aside>

          {/* Right legal sections */}
          <article className="flex flex-col gap-9">
            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-28 flex flex-col gap-3 border-b border-border/80 pb-8 last:border-b-0 last:pb-0"
              >
                <h2
                  id={`${section.id}-title`}
                  className="m-0 flex items-baseline gap-3 text-[22px] font-extrabold leading-[1.25] text-emerald sm:text-[24px]"
                >
                  <span className="text-base font-bold text-gold-antique">
                    {section.number}
                  </span>
                  <span>{section.title}</span>
                </h2>

                {section.blocks.map((block, idx) => {
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={idx}
                        className="m-0 text-[15px] leading-[1.7] text-text-muted sm:text-base"
                      >
                        {block.text}
                      </p>
                    );
                  }

                  if (block.type === "lead-paragraph") {
                    return (
                      <p
                        key={idx}
                        className="m-0 text-[15px] leading-[1.7] text-text-muted sm:text-base"
                      >
                        <strong className="font-semibold text-emerald">
                          {block.lead}
                        </strong>{" "}
                        {block.text}
                      </p>
                    );
                  }

                  return (
                    <ul
                      key={idx}
                      className="m-0 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-[1.7] text-text-muted sm:text-base"
                    >
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {item.lead ? (
                            <strong className="font-semibold text-emerald">
                              {item.lead}{" "}
                            </strong>
                          ) : null}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  );
                })}
              </section>
            ))}

            <p className="m-0 rounded-[16px] border border-border bg-sand/60 px-5 py-4 text-sm text-text-muted">
              {content.disclaimer}
            </p>
          </article>
        </Container>
      </main>

      <Footer hashPrefix="/" />
    </>
  );
}
