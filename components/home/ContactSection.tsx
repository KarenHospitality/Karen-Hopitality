import Image from "next/image";
import { ContactForm } from "@/components/home/ContactForm";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { contactSection } from "@/data/sections";
import { site } from "@/data/site";

export function ContactSection() {
  const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pb-[72px] md:pb-[112px]"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[36px]">
          <Image
            src={contactSection.backgroundImage}
            alt=""
            fill
            sizes="(min-width:1280px) 1192px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(8,36,26,0.88)]"
          />

          <div className="relative z-10 flex flex-wrap items-center gap-10 px-5 py-10 sm:gap-12 sm:px-[clamp(24px,5vw,72px)] sm:py-14 md:py-[72px]">
            <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 text-pearl">
              <h2
                id="contact-heading"
                className="m-0 text-[clamp(34px,4vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ivory"
              >
                {contactSection.heading}
              </h2>
              <p className="m-0 text-lg">{contactSection.description}</p>

              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 font-semibold text-ivory no-underline transition-colors hover:text-gold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gold/18 text-gold">
                    <Icon name="phone" size={18} />
                  </span>
                  <span>{site.phone}</span>
                </a>

                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 font-semibold text-ivory no-underline transition-colors hover:text-gold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gold/18 text-gold">
                    <Icon name="mail" size={18} />
                  </span>
                  <span className="break-all">{site.email}</span>
                </a>

                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gold/18 text-gold">
                    <Icon name="map-pin" size={18} />
                  </span>
                  <span>{fullAddress}</span>
                </span>

                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gold/18 text-gold">
                    <Icon name="clock" size={18} />
                  </span>
                  <span>{site.hours}</span>
                </span>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
