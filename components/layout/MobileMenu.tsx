"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { mainNav, primaryCta, site } from "@/data/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({
  open,
  onClose,
  activeSection,
  returnFocusRef,
}: MobileMenuProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const resolveHref = (href: string) =>
    !isHome && href.startsWith("#") ? `/${href}` : href;

  useLockBodyScroll(open);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      closeBtnRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef.current?.focus();
    }
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-emerald-deep/70 backdrop-blur-xs"
      />

      <div
        ref={drawerRef}
        className="relative z-10 flex h-full w-full max-w-[360px] flex-col justify-between overflow-y-auto border-l border-gold/25 bg-emerald p-6 shadow-[var(--shadow-floating)]"
      >
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4 border-b border-gold/20 pb-5">
            <Link
              href={isHome ? "#top" : "/"}
              onClick={onClose}
              aria-label="Karen Hospitality home"
              className="inline-flex shrink-0"
            >
              <Image
                src="/brand/logo-gold.png"
                alt="Karen Hospitality — Endless Hospitality Solutions"
                width={261}
                height={36}
                className="block h-[30px] w-auto"
              />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {mainNav.map((item) => {
                const sectionId = item.href.replace(/^#/, "");
                const isActive = item.href.startsWith("#")
                  ? isHome && activeSection === sectionId
                  : pathname === item.href;

                return (
                  <li key={item.href}>
                    {item.href.startsWith("/") ? (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between border-b border-ivory/10 text-[20px] font-medium transition-colors",
                          isActive
                            ? "text-gold"
                            : "text-ivory hover:text-gold",
                        )}
                      >
                        <span>{item.label}</span>
                        <Icon
                          name="arrow-right"
                          size={18}
                          className="text-gold/70"
                        />
                      </Link>
                    ) : (
                      <a
                        href={resolveHref(item.href)}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between border-b border-ivory/10 text-[20px] font-medium transition-colors",
                          isActive
                            ? "text-gold"
                            : "text-ivory hover:text-gold",
                        )}
                      >
                        <span>{item.label}</span>
                        <Icon
                          name="arrow-right"
                          size={18}
                          className="text-gold/70"
                        />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 pt-8">
          <Button
            href={resolveHref(primaryCta.href)}
            variant="primary"
            onClick={onClose}
            className="w-full"
          >
            {primaryCta.label}
          </Button>
          <a
            href={site.phoneHref}
            onClick={onClose}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-base font-semibold text-ivory transition-colors hover:bg-ivory/10"
          >
            <Icon name="phone" size={16} className="text-gold" />
            <span>{site.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
