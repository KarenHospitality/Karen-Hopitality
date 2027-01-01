"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { mainNav, primaryCta } from "@/data/site";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrolled(80);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const resolveHref = (href: string) =>
    !isHome && href.startsWith("#") ? `/${href}` : href;

  useEffect(() => {
    if (!isHome) return;

    const ids = mainNav
      .map((item) => item.href)
      .filter((href) => href.startsWith("#"))
      .map((href) => href.slice(1));

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  return (
    <div className="relative z-20 h-[94px] sm:h-[100px]">
      <header
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "fixed inset-x-0 top-0 z-40 w-full border-b border-gold/25 bg-[rgba(8,36,26,0.92)] px-6 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-[14px]"
            : "relative z-20 px-6 py-4",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1240px] items-center justify-between gap-3 sm:gap-5 transition-all duration-300",
            scrolled
              ? "py-0"
              : "rounded-full border border-[rgba(251,248,241,0.14)] bg-[rgba(251,248,241,0.08)] py-2 pr-2 pl-4 backdrop-blur-[14px] sm:py-2.5 sm:pr-2.5 sm:pl-6",
          )}
        >
          <Link
            href={isHome ? "#top" : "/"}
            aria-label="Karen Hospitality home"
            className="flex min-w-0 shrink items-center"
          >
            <Image
              src="/brand/logo-gold.png"
              alt="Karen Hospitality — Endless Hospitality Solutions"
              width={261}
              height={36}
              preload
              className="block h-[28px] w-auto sm:h-[36px]"
            />
          </Link>

          <nav aria-label="Main" className="flex items-center gap-7">
            <div className="hidden items-center gap-[26px] text-[15px] font-medium nav:flex">
              {mainNav.map((item) => {
                const sectionId = item.href.replace(/^#/, "");
                const isActive = item.href.startsWith("#")
                  ? isHome && activeSection === sectionId
                  : pathname === item.href;
                const href = resolveHref(item.href);
                const linkClass = cn(
                  "relative py-1 whitespace-nowrap transition-colors duration-200",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-gold after:transition-transform after:duration-200",
                  isActive
                    ? "text-gold after:scale-x-100"
                    : "text-ivory after:scale-x-0 hover:text-gold hover:after:scale-x-100",
                );

                return item.href.startsWith("/") ? (
                  <Link key={item.href} href={href} className={linkClass}>
                    {item.label}
                  </Link>
                ) : (
                  <a key={item.href} href={href} className={linkClass}>
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="hidden sm:block">
                <Button
                  href={resolveHref(primaryCta.href)}
                  variant="primary"
                  size="sm"
                >
                  {primaryCta.label}
                </Button>
              </div>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="inline-flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full border border-[rgba(251,248,241,0.3)] bg-transparent p-0 text-ivory transition-colors hover:border-gold hover:text-gold nav:hidden"
              >
                <Icon name="menu" size={22} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        returnFocusRef={menuButtonRef}
      />
    </div>
  );
}
