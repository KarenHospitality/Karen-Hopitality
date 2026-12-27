import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chefRecruitment } from "@/data/sections";

export function ChefRecruitment() {
  return (
    <section
      id="chefs"
      aria-labelledby="chefs-heading"
      className="pb-[72px] md:pb-[112px]"
    >
      <Container>
        <div className="flex flex-wrap overflow-hidden rounded-[36px] bg-emerald-deep">
          <div className="relative min-h-[320px] flex-[1_1_440px] md:min-h-[480px]">
            <Image
              src={chefRecruitment.image.src}
              alt={chefRecruitment.image.alt}
              fill
              sizes="(min-width:1024px) 580px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6 px-[clamp(24px,5vw,64px)] py-12 text-pearl md:py-16">
            <Eyebrow tone="dark">{chefRecruitment.eyebrow}</Eyebrow>

            <h2
              id="chefs-heading"
              className="m-0 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ivory"
            >
              {chefRecruitment.heading}
            </h2>

            <p className="m-0 text-base leading-[1.6] text-pearl">
              {chefRecruitment.intro}
            </p>

            <ol className="m-0 flex list-none flex-col gap-[18px] p-0">
              {chefRecruitment.steps.map((step) => (
                <li key={step.number} className="flex gap-[18px]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-extrabold text-emerald-deep">
                    {step.number}
                  </span>
                  <span>
                    <strong className="font-semibold text-ivory">
                      {step.title}
                    </strong>
                    <br />
                    {step.description}
                  </span>
                </li>
              ))}
            </ol>

            <p className="m-0 rounded-[14px] bg-[rgba(251,248,241,0.06)] px-4 py-3.5 text-[13px] text-muted-on-dark">
              {chefRecruitment.disclaimer}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
