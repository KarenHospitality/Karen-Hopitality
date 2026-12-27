import Image from "next/image";
import type { Service } from "@/types/content";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-white transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:translate-y-0">
      <div className="relative h-[200px] overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width:1200px) 300px, (min-width:640px) 50vw, 100vw"
          style={
            service.image.objectPosition
              ? { objectPosition: service.image.objectPosition }
              : undefined
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 px-6 pt-[22px] pb-[26px]">
        <span className="text-[13px] font-bold text-gold-antique">
          {service.number}
        </span>
        <h3 className="m-0 text-[19px] font-bold leading-[1.3] text-emerald">
          {service.title}
        </h3>
        <p className="m-0 flex-1 text-[15px] text-text-muted">
          {service.shortDescription}
        </p>
        <a
          href={service.href}
          className="inline-flex min-h-[44px] items-center self-start -mb-2.5 text-sm font-semibold text-emerald underline underline-offset-4 transition-colors hover:text-gold-antique"
        >
          Learn more →
        </a>
      </div>
    </article>
  );
}
