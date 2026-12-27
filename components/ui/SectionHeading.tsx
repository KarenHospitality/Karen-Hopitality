import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  accent?: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  heading,
  accent,
  intro,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  const titleBlock = (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "items-center text-center" : "max-w-[680px]",
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={cn(
          "m-0 text-[clamp(32px,3.6vw,50px)] font-extrabold leading-[1.1] tracking-[-0.02em]",
          tone === "dark" ? "text-ivory" : "text-emerald",
        )}
      >
        {heading}
        {accent ? (
          <>
            {" "}
            <span
              className={cn(
                "font-accent text-[1.1em] font-semibold italic",
                tone === "dark" ? "text-gold" : "text-gold-antique",
              )}
            >
              {accent}
            </span>
          </>
        ) : null}
      </h2>
    </div>
  );

  if (!intro) {
    return <div className={className}>{titleBlock}</div>;
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-5",
        className,
      )}
    >
      {titleBlock}
      <p
        className={cn(
          "m-0 max-w-[420px] text-base leading-[1.6]",
          tone === "dark" ? "text-pearl" : "text-text-muted",
        )}
      >
        {intro}
      </p>
    </div>
  );
}
