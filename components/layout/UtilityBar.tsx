import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";

export function UtilityBar() {
  return (
    <div className="relative z-10 hidden border-b border-gold/25 bg-[rgba(8,36,26,0.55)] text-[13px] text-pearl sm:block">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span>{site.utilityBarText}</span>
        <div className="flex items-center gap-6">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-1.5 text-pearl transition-colors hover:text-gold"
          >
            <Icon name="phone" size={14} />
            <span>{site.phone}</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 text-pearl transition-colors hover:text-gold"
          >
            <Icon name="mail" size={14} />
            <span>{site.email}</span>
          </a>
        </div>
      </Container>
    </div>
  );
}
