import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { footerColumns, legalLinks } from "@/data/sections";
import { site } from "@/data/site";

const socialLinks: Array<{
  name: Extract<IconName, "linkedin" | "instagram" | "facebook">;
  label: string;
  href: string;
}> = [
  {
    name: "linkedin",
    label: "Karen Hospitality on LinkedIn",
    href: site.social.linkedin,
  },
  {
    name: "instagram",
    label: "Karen Hospitality on Instagram",
    href: site.social.instagram,
  },
  {
    name: "facebook",
    label: "Karen Hospitality on Facebook",
    href: site.social.facebook,
  },
];

async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

type FooterProps = {
  hashPrefix?: string;
};

export async function Footer({ hashPrefix = "" }: FooterProps) {
  const visibleSocials = socialLinks.filter((item) => item.href.trim() !== "");
  const currentYear = await getCurrentYear();
  const resolveHref = (href: string) =>
    href.startsWith("#") ? `${hashPrefix}${href}` : href;

  return (
    <footer className="px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 rounded-[32px] bg-emerald-footer px-6 pt-12 pb-6 text-pearl sm:gap-12 sm:px-[clamp(24px,4vw,56px)] sm:pt-16 sm:pb-7">
        <div className="flex flex-wrap gap-x-12 gap-y-10">
          <div className="flex max-w-[380px] flex-[1.6_1_280px] flex-col gap-5">
            <a
              href={resolveHref("#top")}
              aria-label="Karen Hospitality home"
              className="self-start"
            >
              <Image
                src="/brand/logo-gold.png"
                alt="Karen Hospitality — Endless Hospitality Solutions"
                width={290}
                height={40}
                className="block h-10 w-auto"
              />
            </a>
            <p className="m-0 text-sm leading-[1.7]">{site.footerDescription}</p>

            {visibleSocials.length > 0 ? (
              <div className="flex gap-2.5">
                {visibleSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[rgba(251,248,241,0.06)] text-pearl transition-colors hover:text-gold"
                  >
                    <Icon name={social.name} size={18} strokeWidth={1.7} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {footerColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="flex flex-[1_1_150px] flex-col gap-3.5"
            >
              <h3 className="m-0 text-[13px] font-bold tracking-[0.12em] uppercase text-gold">
                {column.title}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
                {column.links.map((link) => {
                  const isRoute =
                    link.href.startsWith("/") && !link.href.startsWith("//");
                  return (
                    <li key={link.label}>
                      {isRoute ? (
                        <Link
                          href={link.href}
                          className="text-pearl no-underline transition-colors hover:text-gold"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={resolveHref(link.href)}
                          className="text-pearl no-underline transition-colors hover:text-gold"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          <div className="flex flex-[1.2_1_220px] flex-col gap-3.5">
            <h3 className="m-0 text-[13px] font-bold tracking-[0.12em] uppercase text-gold">
              Contact
            </h3>
            <address className="flex flex-col gap-2.5 text-sm not-italic">
              <a
                href={site.phoneHref}
                className="text-pearl no-underline transition-colors hover:text-gold"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="break-all text-pearl no-underline transition-colors hover:text-gold"
              >
                {site.email}
              </a>
              <span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </span>
              <span className="text-gold">{site.hours}</span>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-gold/20 pt-6 text-[13px] text-muted-on-dark">
          <span>
            © {currentYear} {site.legalName}. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-on-dark underline underline-offset-4 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={resolveHref("#top")}
              className="text-muted-on-dark underline underline-offset-4 transition-colors hover:text-gold"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
