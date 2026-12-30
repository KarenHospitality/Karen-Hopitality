import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/home/CtaBand";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { notFoundContent } from "@/data/not-found";

export const metadata: Metadata = {
  title: {
    absolute: "Page Not Found (404) | Karen Hospitality",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <SkipLink />

      {/* 1. Hero section with infinity pattern overlay */}
      <section
        id="top"
        className="relative overflow-hidden bg-emerald-deep"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        >
          <defs>
            <pattern
              id="k404-infinity"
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
          <rect width="100%" height="100%" fill="url(#k404-infinity)" />
        </svg>

        <UtilityBar />
        <Header />

        <main
          id="main"
          className="relative z-10 mx-auto flex max-w-[980px] flex-col items-center gap-6 px-6 pt-[72px] pb-[112px] text-center"
        >
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-[clamp(8px,2vw,24px)] font-display text-[clamp(120px,18vw,260px)] font-semibold leading-[0.9] text-transparent [-webkit-text-stroke:2px_#C9A45C]"
          >
            <span>4</span>
            <Image
              src="/brand/crest-gold.png"
              alt=""
              width={210}
              height={183}
              preload
              className="h-auto w-[clamp(110px,15vw,210px)]"
            />
            <span>4</span>
          </div>

          <Eyebrow tone="dark" className="tracking-[0.24em]">
            {notFoundContent.eyebrow}
          </Eyebrow>

          <h1 className="m-0 font-display text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.1] text-ivory text-balance">
            {notFoundContent.heading}
          </h1>

          <p className="m-0 max-w-[560px] text-lg leading-[1.65] text-pearl">
            {notFoundContent.description}
          </p>

          <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button
              href={notFoundContent.primaryCta.href}
              variant="primary"
              className="w-full sm:w-auto"
            >
              {notFoundContent.primaryCta.label}
            </Button>
            <Button
              href={notFoundContent.secondaryCta.href}
              variant="outline-light"
              className="w-full sm:w-auto"
            >
              {notFoundContent.secondaryCta.label}
            </Button>
          </div>

          <form
            role="search"
            action={notFoundContent.search.action}
            method="get"
            className="flex w-full max-w-[520px] items-center gap-2 rounded-full border border-gold/40 bg-[rgba(251,248,241,0.08)] p-1.5 transition-shadow focus-within:border-gold focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 focus-within:ring-offset-emerald-deep"
          >
            <input
              type="hidden"
              name="sitesearch"
              value={notFoundContent.search.siteDomain}
            />
            <label htmlFor="q404" className="sr-only">
              {notFoundContent.search.label}
            </label>
            <input
              id="q404"
              type="search"
              name="q"
              placeholder={notFoundContent.search.placeholder}
              className="h-[46px] min-w-0 flex-1 rounded-full border-0 bg-transparent px-[18px] text-[15px] text-ivory placeholder:text-pearl/70 outline-none focus:outline-none focus-visible:outline-none"
            />
            <button
              type="submit"
              className="h-[46px] shrink-0 cursor-pointer rounded-full border-0 bg-gold px-[22px] text-[15px] font-bold text-emerald-deep transition-[filter,transform] duration-200 hover:-translate-y-0.5 hover:brightness-110 motion-reduce:hover:translate-y-0"
            >
              {notFoundContent.search.buttonLabel}
            </button>
          </form>
        </main>
      </section>

      {/* 2. Popular pages */}
      <section aria-labelledby="popular-pages-heading" className="py-[88px]">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <Eyebrow>{notFoundContent.popular.eyebrow}</Eyebrow>
            <h2
              id="popular-pages-heading"
              className="m-0 text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-emerald"
            >
              {notFoundContent.popular.heading}
            </h2>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
            {notFoundContent.popular.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col gap-2.5 rounded-[22px] border border-border bg-white p-[26px] no-underline transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-emerald text-gold">
                  <Icon name="arrow-right" size={16} strokeWidth={2} />
                </span>
                <strong className="text-lg font-bold text-emerald">
                  {item.title}
                </strong>
                <span className="text-[15px] text-text-muted">
                  {item.description}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. CTA Band */}
      <CtaBand hashPrefix="/" className="pb-24 md:pb-24" />

      {/* 4. Footer */}
      <Footer hashPrefix="/" />
    </>
  );
}
