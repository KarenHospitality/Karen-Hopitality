import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSection } from "@/data/sections";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-sand py-[72px] md:py-[112px]"
    >
      <Container className="flex flex-col gap-10 md:gap-14">
        <SectionHeading
          id="process-heading"
          eyebrow={processSection.eyebrow}
          heading={processSection.heading}
          align="center"
        />

        <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {processSection.steps.map((step, index) => {
            const isLast = index === processSection.steps.length - 1;

            return (
              <li
                key={step.number}
                className={cn(
                  "flex h-full flex-col gap-3 rounded-[24px] px-7 py-8 transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0",
                  isLast ? "bg-emerald" : "bg-ivory",
                )}
              >
                <span className="text-[44px] font-extrabold leading-none text-gold">
                  {step.number}
                </span>
                <h3
                  className={cn(
                    "m-0 text-[19px] font-bold leading-[1.3]",
                    isLast ? "text-ivory" : "text-emerald",
                  )}
                >
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "m-0 text-[15px]",
                    isLast ? "text-pearl" : "text-text-muted",
                  )}
                >
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
