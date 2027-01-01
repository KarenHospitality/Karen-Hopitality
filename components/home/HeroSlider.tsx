"use client";

import { useCallback, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { HERO_INTERVAL_MS, heroSlides } from "@/data/hero-slides";
import { useAutoplay } from "@/hooks/useAutoplay";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type HeroSliderProps = {
  children?: ReactNode;
};

export function HeroSlider({ children }: HeroSliderProps) {
  const [active, setActive] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const reducedMotion = useReducedMotion();
  const total = heroSlides.length;

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
    setProgressKey((k) => k + 1);
  }, [total]);

  const { paused, resetTimer, handlers } = useAutoplay({
    enabled: !reducedMotion,
    intervalMs: HERO_INTERVAL_MS,
    onTick: nextSlide,
    pauseOnHover: false,
    pauseOnFocus: false,
  });

  const goTo = useCallback(
    (index: number) => {
      const normalized = ((index % total) + total) % total;
      setActive(normalized);
      setProgressKey((k) => k + 1);
      resetTimer();
    },
    [total, resetTimer],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    }
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Karen Hospitality highlights"
      onKeyDown={handleKeyDown}
      {...handlers}
      className="relative flex min-h-[600px] flex-col overflow-hidden bg-[#0A2C20] md:min-h-[780px]"
    >
      {/* Background images: full width on mobile, right 60% on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-0 md:left-[40%]"
      >
        {heroSlides.map((slide, index) => {
          const isActive = index === active;
          return (
            <Image
              key={slide.id}
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              sizes="(min-width:768px) 60vw, 100vw"
              preload={index === 0}
              fetchPriority={index === 0 ? "high" : undefined}
              loading={index === 0 ? undefined : "eager"}
              style={{
                objectPosition: slide.image.objectPosition ?? "center center",
                transition: reducedMotion
                  ? "none"
                  : "opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1), transform 8s ease-out",
              }}
              className={cn(
                "object-cover will-change-transform",
                isActive
                  ? reducedMotion
                    ? "opacity-100 scale-100"
                    : "opacity-100 scale-[1.08]"
                  : "opacity-0 scale-100",
              )}
            />
          );
        })}
      </div>

      {/* Overlay gradient (lighter 68% dark green on mobile, smooth fade from #0A2C20 on left into right 60% photo on desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[rgba(10,44,32,0.68)] md:bg-[linear-gradient(90deg,#0A2C20_0%,rgba(10,44,32,0.88)_36%,rgba(10,44,32,0.48)_52%,rgba(10,44,32,0.12)_74%,rgba(10,44,32,0.04)_100%)]"
      />

      {/* UtilityBar + Header */}
      {children}

      {/* Hero content & controls */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center gap-8 py-12 pb-16 md:gap-10 md:py-[72px] md:pb-[88px]">
        <div className="grid">
          {heroSlides.map((slide, index) => {
            const isActive = index === active;
            const HeadingTag = index === 0 ? "h1" : "h2";

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
                aria-hidden={!isActive}
                style={{
                  transition: reducedMotion
                    ? "none"
                    : "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.9s",
                }}
                className={cn(
                  "[grid-area:1/1] flex flex-col justify-center gap-5 md:gap-[26px]",
                  isActive
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-4 opacity-0",
                )}
              >
                <Eyebrow tone="dark" withRule>
                  {slide.eyebrow}
                </Eyebrow>

                <HeadingTag className="m-0 max-w-[820px] font-display text-[clamp(32px,5.4vw,74px)] font-semibold leading-[1.08] tracking-normal text-ivory text-balance">
                  {slide.heading}
                </HeadingTag>

                <p className="m-0 max-w-[560px] text-base leading-[1.65] text-pearl sm:text-lg">
                  {slide.description}
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:gap-3.5">
                  <Button
                    href={slide.primaryCta.href}
                    variant="primary"
                    tabIndex={isActive ? 0 : -1}
                    className="w-full sm:w-auto"
                  >
                    {slide.primaryCta.label}
                  </Button>
                  <Button
                    href={slide.secondaryCta.href}
                    variant="outline-light"
                    tabIndex={isActive ? 0 : -1}
                    className="w-full sm:w-auto"
                  >
                    {slide.secondaryCta.label}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center gap-[18px]">
          <span
            aria-live="polite"
            className="min-w-[64px] font-display text-[15px] text-ivory"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-2">
            {heroSlides.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative h-1 cursor-pointer overflow-visible rounded-[2px] border-0 bg-ivory/25 p-0 transition-[width] duration-400 ease-out",
                    "before:absolute before:-inset-y-4 before:inset-x-0 before:content-['']",
                    isActive ? "w-16" : "w-7",
                  )}
                >
                  <span className="absolute inset-0 overflow-hidden rounded-[2px]">
                    {isActive ? (
                      <span
                        key={progressKey}
                        className="ke-hero-progress absolute inset-y-0 left-0 bg-gold"
                        style={
                          reducedMotion
                            ? { width: "100%" }
                            : {
                                animation: `ke-fill ${HERO_INTERVAL_MS}ms linear forwards`,
                                animationPlayState: paused
                                  ? "paused"
                                  : "running",
                              }
                        }
                      />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ml-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous slide"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-transparent text-ivory transition-colors hover:bg-ivory/10"
            >
              <Icon name="arrow-left" size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next slide"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-gold text-emerald-deep transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 motion-reduce:hover:translate-y-0"
            >
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
