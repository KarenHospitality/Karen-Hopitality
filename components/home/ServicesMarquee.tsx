import { Fragment } from "react";
import { marqueeItems } from "@/data/site";

export function ServicesMarquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-t border-gold/25 bg-emerald py-[22px]"
    >
      <div
        className="ke-marquee-track flex w-max gap-8 whitespace-nowrap text-[18px] font-bold text-pearl sm:gap-12 sm:text-[22px]"
        style={{ animation: "ke-scroll 40s linear infinite" }}
      >
        {[0, 1].map((dup) => (
          <Fragment key={dup}>
            {marqueeItems.map((item) => (
              <Fragment key={`${dup}-${item}`}>
                <span>{item}</span>
                <span className="text-gold">✦</span>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
