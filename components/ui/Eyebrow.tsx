import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: string;
  tone?: "light" | "dark";
  withRule?: boolean;
  className?: string;
};

export function Eyebrow({
  children,
  tone = "light",
  withRule = false,
  className,
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center uppercase",
        withRule
          ? "gap-3.5 text-[13px] font-semibold tracking-[0.24em]"
          : "text-[13px] sm:text-sm font-bold tracking-[0.14em]",
        tone === "dark" ? "text-gold" : "text-gold-antique",
        className,
      )}
    >
      {withRule ? (
        <span aria-hidden="true" className="h-px w-10 bg-gold" />
      ) : null}
      {children}
    </span>
  );
}
