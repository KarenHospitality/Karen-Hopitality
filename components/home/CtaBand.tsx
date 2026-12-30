import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ctaBand } from "@/data/sections";
import { primaryCta, site } from "@/data/site";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  hashPrefix?: string;
  className?: string;
};

export function CtaBand({ hashPrefix = "", className }: CtaBandProps) {
  const ctaHref = primaryCta.href.startsWith("#")
    ? `${hashPrefix}${primaryCta.href}`
    : primaryCta.href;

  return (
    <section
      aria-label="Book a consultation"
      className={cn("pb-[72px] md:pb-[112px]", className)}
    >
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[28px] bg-emerald px-[clamp(24px,4vw,56px)] py-10">
          <div className="flex min-w-0 flex-1 basis-[520px] flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            <Image
              src="/brand/crest-gold.png"
              alt=""
              width={68}
              height={59}
              className="h-auto w-[68px] shrink-0"
            />
            <div className="flex flex-col gap-1.5">
              <h2 className="m-0 text-[clamp(22px,2.2vw,30px)] font-extrabold leading-[1.2] tracking-[-0.01em] text-ivory">
                {ctaBand.heading}
              </h2>
              <p className="m-0 text-base text-pearl">{ctaBand.description}</p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button
              href={ctaHref}
              variant="primary"
              className="w-full sm:w-auto"
            >
              {primaryCta.label}
            </Button>
            <Button
              href={site.phoneHref}
              variant="outline-light"
              className="w-full sm:w-auto"
            >
              <Icon name="phone" size={16} />
              <span>{site.phone}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
