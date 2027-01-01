"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  submitContactPageForm,
  type ContactPageFormState,
} from "@/app/actions/contact";
import { Icon } from "@/components/ui/Icon";
import { contactPageContent } from "@/data/contact-page";
import { primaryCta } from "@/data/site";
import { cn } from "@/lib/utils";

const initialState: ContactPageFormState = {
  status: "idle",
};

const inputClass =
  "w-full h-[50px] rounded-[14px] border border-border-input bg-white px-4 text-[15px] text-emerald placeholder:text-text-subtle focus:outline-2 focus:outline-gold focus:outline-offset-1 disabled:opacity-60";

export function ContactPageForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactPageForm,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const errors = state.fieldErrors ?? {};
  const { formSection } = contactPageContent;

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-label="Request a consultation"
      className="flex flex-col gap-5 rounded-[28px] border border-border bg-white p-6 sm:p-9"
    >
      <h3 className="m-0 text-[22px] font-extrabold text-emerald">
        {formSection.formTitle}
      </h3>

      {/* Hidden honeypot */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="cu-company">Company</label>
        <input
          id="cu-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-name"
            className="text-sm font-semibold text-emerald"
          >
            Full name <span className="text-garnet" aria-hidden="true">*</span>
          </label>
          <input
            id="cu-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            disabled={isPending}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cu-name-error" : undefined}
            className={cn(inputClass, errors.name && "border-garnet")}
          />
          {errors.name ? (
            <p id="cu-name-error" className="m-0 text-xs font-medium text-garnet">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-email"
            className="text-sm font-semibold text-emerald"
          >
            Email <span className="text-garnet" aria-hidden="true">*</span>
          </label>
          <input
            id="cu-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            disabled={isPending}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cu-email-error" : undefined}
            className={cn(inputClass, errors.email && "border-garnet")}
          />
          {errors.email ? (
            <p id="cu-email-error" className="m-0 text-xs font-medium text-garnet">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-phone"
            className="text-sm font-semibold text-emerald"
          >
            Phone <span className="text-garnet" aria-hidden="true">*</span>
          </label>
          <input
            id="cu-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            disabled={isPending}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "cu-phone-error" : undefined}
            className={cn(inputClass, errors.phone && "border-garnet")}
          />
          {errors.phone ? (
            <p id="cu-phone-error" className="m-0 text-xs font-medium text-garnet">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-restaurant"
            className="text-sm font-semibold text-emerald"
          >
            Restaurant name
          </label>
          <input
            id="cu-restaurant"
            name="restaurantName"
            type="text"
            autoComplete="organization"
            disabled={isPending}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-location"
            className="text-sm font-semibold text-emerald"
          >
            City &amp; state{" "}
            <span className="text-garnet" aria-hidden="true">*</span>
          </label>
          <input
            id="cu-location"
            name="location"
            type="text"
            required
            autoComplete="address-level2"
            disabled={isPending}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "cu-location-error" : undefined}
            className={cn(inputClass, errors.location && "border-garnet")}
          />
          {errors.location ? (
            <p
              id="cu-location-error"
              className="m-0 text-xs font-medium text-garnet"
            >
              {errors.location}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cu-date"
            className="text-sm font-semibold text-emerald"
          >
            Target date (if opening)
          </label>
          <input
            id="cu-date"
            name="targetDate"
            type="text"
            placeholder="e.g. Summer 2027"
            disabled={isPending}
            className={inputClass}
          />
        </div>
      </div>

      {/* Restaurant stage */}
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-1 text-sm font-semibold text-emerald">
          Your restaurant is a…
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {formSection.restaurantStages.map((stage, index) => (
            <label
              key={stage}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-border-input bg-ivory/60 px-4 py-2 text-sm font-medium text-emerald transition-colors has-[:checked]:border-emerald has-[:checked]:bg-emerald has-[:checked]:text-ivory"
            >
              <input
                type="radio"
                name="stage"
                value={stage}
                defaultChecked={index === 0}
                disabled={isPending}
                className="accent-gold"
              />
              <span>{stage}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Services checkboxes */}
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-1 text-sm font-semibold text-emerald">
          Services you’re interested in
        </legend>
        <div className="flex flex-wrap gap-2">
          {formSection.serviceOptions.map((service) => (
            <label
              key={service}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-border-input bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-gold has-[:checked]:border-emerald has-[:checked]:bg-mint has-[:checked]:text-emerald"
            >
              <input
                type="checkbox"
                name="services"
                value={service}
                disabled={isPending}
                className="h-4 w-4 accent-emerald"
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="cu-message"
          className="text-sm font-semibold text-emerald"
        >
          How can we help?{" "}
          <span className="text-garnet" aria-hidden="true">*</span>
        </label>
        <textarea
          id="cu-message"
          name="message"
          rows={4}
          required
          disabled={isPending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cu-message-error" : undefined}
          className={cn(
            inputClass,
            "h-[116px] resize-y py-3.5",
            errors.message && "border-garnet",
          )}
        />
        {errors.message ? (
          <p
            id="cu-message-error"
            className="m-0 text-xs font-medium text-garnet"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Consent */}
      <div className="flex flex-col gap-1">
        <label className="inline-flex cursor-pointer items-start gap-2.5 text-sm text-text-muted">
          <input
            type="checkbox"
            name="consent"
            required
            disabled={isPending}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "cu-consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-emerald"
          />
          <span>
            {formSection.consentText}{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-emerald underline underline-offset-4 hover:text-gold-antique"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p
            id="cu-consent-error"
            className="m-0 text-xs font-medium text-garnet"
          >
            {errors.consent}
          </p>
        ) : null}
      </div>

      {state.status === "success" && state.message ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2.5 rounded-[14px] border border-emerald/25 bg-mint px-4 py-3 text-sm font-medium text-emerald"
        >
          <Icon name="check" size={18} className="text-emerald" />
          <span>{state.message}</span>
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="rounded-[14px] border border-garnet/30 bg-garnet/10 px-4 py-3 text-sm font-medium text-garnet"
        >
          {state.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="min-h-[54px] w-full cursor-pointer rounded-full border-0 bg-garnet px-7 py-4 text-base font-semibold text-white transition-[transform,filter,opacity] duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0"
      >
        {isPending ? "Sending..." : primaryCta.label}
      </button>

      <p className="m-0 text-center text-xs text-text-subtle">
        {formSection.responseNote}
      </p>
    </form>
  );
}
