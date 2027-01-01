"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { testimonials } from "@/data/sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const showPlaceholders =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS !== undefined
    ? process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_TESTIMONIALS === "true"
    : process.env.NODE_ENV !== "production";

export function Testimonials() {
  const items = showPlaceholders
    ? testimonials
    : testimonials.filter((item) => !item.isPlaceholder);

  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  if (items.length === 0) return null;

  const total = items.length;
  const currentIndex = active % total;
  const current = items[currentIndex];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="pb-[72px] md:pb-[112px]"
    >
      <Container>
        <div className="flex flex-wrap items-center gap-8 rounded-[36px] bg-emerald px-6 py-10 sm:gap-12 sm:px-[clamp(24px,5vw,72px)] md:py-16">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px]">
            <Eyebrow tone="dark">Client stories</Eyebrow>
            <h2
              id="testimonials-heading"
              className="m-0 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ivory"
            >
              What Restaurant Owners Say
            </h2>

            {total > 1 ? (
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-ivory transition-colors hover:bg-ivory/10"
                >
                  <Icon name="arrow-left" size={20} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full border-0 bg-gold text-emerald-deep transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 motion-reduce:hover:translate-y-0"
                >
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-6 rounded-[28px] border border-gold/30 bg-[rgba(251,248,241,0.06)] p-6 sm:p-10">
            <div
              role="img"
              aria-label={`${current.rating} out of 5 stars`}
              className="flex gap-1 text-gold"
            >
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Icon key={idx} name="star" size={18} />
              ))}
            </div>

            <div aria-live="polite" className="grid">
              {items.map((item, index) => {
                const isActive = index === currentIndex;
                return (
                  <div
                    key={`${item.business}-${index}`}
                    aria-hidden={!isActive}
                    className={cn(
                      "[grid-area:1/1] flex flex-col gap-6",
                      reducedMotion
                        ? "transition-none"
                        : "transition-opacity duration-400 ease-in-out",
                      isActive ? "visible opacity-100" : "invisible opacity-0",
                    )}
                  >
                    <blockquote className="m-0 text-[18px] font-medium leading-[1.45] text-ivory sm:text-[24px]">
                      “{item.quote}”
                    </blockquote>
                    <p className="m-0 flex flex-col">
                      <strong className="font-bold text-ivory">
                        {item.role ? `${item.name}, ${item.role}` : item.name}
                      </strong>
                      <span className="text-sm text-gold">
                        {item.business} · {item.location}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>

            {total > 1 ? (
              <div className="flex items-center gap-2">
                {items.map((item, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={`${item.business}-dot-${index}`}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative h-1.5 cursor-pointer rounded-[3px] border-0 p-0 transition-all duration-300",
                        "before:absolute before:-inset-y-4 before:inset-x-0 before:content-['']",
                        isActive ? "w-7 bg-gold" : "w-2.5 bg-gold/35",
                      )}
                    />
                  );
                })}
              </div>
            ) : null}

            {current.isPlaceholder ? (
              <p className="m-0 text-xs text-muted-on-dark">
                Sample testimonials for layout — final client quotes to follow.
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
