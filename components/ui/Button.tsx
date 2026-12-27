import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline-light" | "text-link";
type Size = "md" | "sm";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "rounded-full bg-garnet text-white font-semibold transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 motion-reduce:hover:translate-y-0",
  "outline-light":
    "rounded-full border border-gold bg-transparent text-ivory font-semibold transition-[transform,filter,background-color] duration-200 hover:-translate-y-0.5 hover:bg-ivory/10 motion-reduce:hover:translate-y-0",
  "text-link":
    "text-sm font-semibold text-emerald underline underline-offset-4 transition-colors duration-200 hover:text-gold-antique min-h-[44px]",
};

const sizeClasses: Record<Size, string> = {
  md: "min-h-[54px] px-[30px] py-4 text-base",
  sm: "min-h-[46px] px-[22px] py-3 text-[15px]",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    variant !== "text-link" && sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (props.href !== undefined) {
    const anchorProps = { ...(rest as Omit<AnchorProps, keyof BaseProps>) };
    delete (anchorProps as Partial<AnchorProps>).href;
    const cleanAnchorProps = anchorProps as Omit<
      AnchorProps,
      keyof BaseProps | "href"
    >;
    const isInternalRoute =
      props.href.startsWith("/") && !props.href.startsWith("//");

    if (isInternalRoute) {
      return (
        <Link href={props.href} className={classes} {...cleanAnchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a href={props.href} className={classes} {...cleanAnchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<
    NativeButtonProps,
    keyof BaseProps
  >;

  return (
    <button
      type={type}
      className={cn("cursor-pointer", classes)}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
