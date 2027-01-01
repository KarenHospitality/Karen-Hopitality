"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactForm,
  type ContactFormState,
} from "@/app/actions/contact";
import { Icon } from "@/components/ui/Icon";
import { contactSection } from "@/data/sections";
import { primaryCta } from "@/data/site";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = {
  status: "idle",
};

const inputBaseClass =
  "w-full h-[52px] rounded-[14px] border border-border-input bg-white px-[18px] text-[15px] text-emerald placeholder:text-text-subtle focus:outline-2 focus:outline-gold focus:outline-offset-1 disabled:opacity-60";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const errors = state.fieldErrors ?? {};

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-label="Request a consultation"
      className="grid min-w-0 flex-[1_1_460px] grid-cols-1 gap-3.5 rounded-[28px] bg-ivory p-5 sm:grid-cols-2 sm:p-9"
    >
      <h3 className="col-span-full m-0 mb-1 text-[22px] font-extrabold text-emerald">
        {contactSection.formTitle}
      </h3>

      {/* Hidden honeypot field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-name"
          className="text-sm font-semibold text-emerald"
        >
          Full name <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          disabled={isPending}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={cn(
            inputBaseClass,
            errors.name && "border-garnet",
          )}
        />
        {errors.name ? (
          <p id="contact-name-error" className="m-0 text-xs font-medium text-garnet">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-email"
          className="text-sm font-semibold text-emerald"
        >
          Email <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={isPending}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={cn(
            inputBaseClass,
            errors.email && "border-garnet",
          )}
        />
        {errors.email ? (
          <p id="contact-email-error" className="m-0 text-xs font-medium text-garnet">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-phone"
          className="text-sm font-semibold text-emerald"
        >
          Phone <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          disabled={isPending}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className={cn(
            inputBaseClass,
            errors.phone && "border-garnet",
          )}
        />
        {errors.phone ? (
          <p id="contact-phone-error" className="m-0 text-xs font-medium text-garnet">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-location"
          className="text-sm font-semibold text-emerald"
        >
          City &amp; state <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-location"
          name="location"
          type="text"
          required
          autoComplete="address-level2"
          disabled={isPending}
          aria-invalid={Boolean(errors.location)}
          aria-describedby={
            errors.location ? "contact-location-error" : undefined
          }
          className={cn(
            inputBaseClass,
            errors.location && "border-garnet",
          )}
        />
        {errors.location ? (
          <p
            id="contact-location-error"
            className="m-0 text-xs font-medium text-garnet"
          >
            {errors.location}
          </p>
        ) : null}
      </div>

      <div className="col-span-full flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-emerald"
        >
          New opening or existing restaurant? Tell us what you need{" "}
          <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          required
          disabled={isPending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={cn(
            inputBaseClass,
            "h-[100px] resize-y py-3.5",
            errors.message && "border-garnet",
          )}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="m-0 text-xs font-medium text-garnet"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {state.status === "success" && state.message ? (
        <div
          role="status"
          aria-live="polite"
          className="col-span-full flex items-center gap-2.5 rounded-[14px] border border-emerald/25 bg-mint px-4 py-3 text-sm font-medium text-emerald"
        >
          <Icon name="check" size={18} className="text-emerald" />
          <span>{state.message}</span>
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="col-span-full rounded-[14px] border border-garnet/30 bg-garnet/10 px-4 py-3 text-sm font-medium text-garnet"
        >
          {state.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="col-span-full min-h-[56px] cursor-pointer rounded-full border-0 bg-garnet px-7 py-4 text-base font-semibold text-white transition-[transform,filter,opacity] duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0"
      >
        {isPending ? "Sending..." : primaryCta.label}
      </button>
    </form>
  );
}
