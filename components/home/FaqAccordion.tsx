"use client";

import { useState } from "react";
import type { Faq } from "@/types/content";

type FaqAccordionProps = {
  items: Faq[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-3">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <details
            key={faq.question}
            open={isOpen}
            className="group rounded-[20px] border border-border bg-white px-6"
          >
            <summary
              onClick={(event) => {
                event.preventDefault();
                setOpenIndex((prev) => (prev === index ? null : index));
              }}
              aria-expanded={isOpen}
              className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-bold text-emerald [&::-webkit-details-marker]:hidden"
            >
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
        );
      })}
    </div>
  );
}
