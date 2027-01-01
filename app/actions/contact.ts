"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { sendLeadNotificationEmail, type LeadEmailPayload } from "@/lib/email";
import { saveLeadToDatabase } from "@/lib/leads";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<
    Record<"name" | "email" | "phone" | "location" | "message", string>
  >;
};

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number must be 30 characters or fewer."),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your city and state.")
    .max(120, "Location must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your restaurant.")
    .max(2000, "Message must be 2000 characters or fewer."),
  company: z.string().optional(),
});

// Simple in-memory sliding-window rate limit (5 requests per 10 minutes per IP).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(key) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(key, timestamps);
  return false;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    location: String(formData.get("location") ?? ""),
    message: String(formData.get("message") ?? ""),
    company: String(formData.get("company") ?? ""),
  };

  // Honeypot check: bots filling the hidden field get a silent success response.
  if (raw.company.trim().length > 0) {
    return {
      status: "success",
      message:
        "Thank you! We received your inquiry and will follow up within one business day.",
    };
  }

  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  const clientKey =
    forwardedFor?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "local";

  if (isRateLimited(clientKey)) {
    return {
      status: "error",
      message:
        "Too many requests. Please wait a few minutes or call us directly.",
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "email" ||
        key === "phone" ||
        key === "location" ||
        key === "message"
      ) {
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
    }

    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const lead: LeadEmailPayload = {
    source: "Homepage Consultation Form",
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    location: parsed.data.location,
    message: parsed.data.message,
  };

  const [dbResult, emailResult] = await Promise.allSettled([
    saveLeadToDatabase(lead),
    sendLeadNotificationEmail(lead),
  ]);

  if (dbResult.status === "rejected") {
    console.error("[contact] Failed to save lead to MongoDB:", dbResult.reason);
  }
  if (emailResult.status === "rejected") {
    console.error(
      "[contact] Failed to send notification email:",
      emailResult.reason,
    );
  }

  if (dbResult.status === "rejected" && emailResult.status === "rejected") {
    return {
      status: "error",
      message:
        "We could not send your request right now. Please call us at +1 224-571-7599 or email info@karenhospitality.com.",
    };
  }

  return {
    status: "success",
    message:
      "Thank you. We’ve received your details and will be in touch within one business day.",
  };
}

export type ContactPageFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<
    Record<
      "name" | "email" | "phone" | "location" | "message" | "consent",
      string
    >
  >;
};

const contactPageSchema = z.object({
  name: contactSchema.shape.name,
  email: contactSchema.shape.email,
  phone: contactSchema.shape.phone,
  restaurantName: z.string().trim().max(120).optional(),
  location: contactSchema.shape.location,
  targetDate: z.string().trim().max(80).optional(),
  stage: z.string().trim().max(60).optional(),
  services: z.array(z.string().trim().max(60)).optional(),
  message: contactSchema.shape.message,
  consent: z.literal("on", {
    error: "Please accept the Privacy Policy so we can contact you.",
  }),
  company: z.string().optional(),
});

export async function submitContactPageForm(
  _prevState: ContactPageFormState,
  formData: FormData,
): Promise<ContactPageFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    restaurantName: String(formData.get("restaurantName") ?? ""),
    location: String(formData.get("location") ?? ""),
    targetDate: String(formData.get("targetDate") ?? ""),
    stage: String(formData.get("stage") ?? ""),
    services: formData.getAll("services").map((v) => String(v)),
    message: String(formData.get("message") ?? ""),
    consent: String(formData.get("consent") ?? ""),
    company: String(formData.get("company") ?? ""),
  };

  if (raw.company.trim().length > 0) {
    return {
      status: "success",
      message:
        "Thank you. We’ve received your details and will be in touch within one business day.",
    };
  }

  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  const clientKey =
    forwardedFor?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "local";

  if (isRateLimited(clientKey)) {
    return {
      status: "error",
      message:
        "Too many requests. Please wait a few minutes or call us directly.",
    };
  }

  const parsed = contactPageSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactPageFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "email" ||
        key === "phone" ||
        key === "location" ||
        key === "message" ||
        key === "consent"
      ) {
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
    }

    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const lead: LeadEmailPayload = {
    source: "Contact Us Page Form",
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    location: parsed.data.location,
    restaurantName: parsed.data.restaurantName || undefined,
    targetDate: parsed.data.targetDate || undefined,
    stage: parsed.data.stage || undefined,
    services: parsed.data.services,
    message: parsed.data.message,
  };

  const [dbResult, emailResult] = await Promise.allSettled([
    saveLeadToDatabase(lead),
    sendLeadNotificationEmail(lead),
  ]);

  if (dbResult.status === "rejected") {
    console.error(
      "[contact-us] Failed to save lead to MongoDB:",
      dbResult.reason,
    );
  }
  if (emailResult.status === "rejected") {
    console.error(
      "[contact-us] Failed to send notification email:",
      emailResult.reason,
    );
  }

  if (dbResult.status === "rejected" && emailResult.status === "rejected") {
    return {
      status: "error",
      message:
        "We could not send your request right now. Please call us at +1 224-571-7599 or email info@karenhospitality.com.",
    };
  }

  return {
    status: "success",
    message:
      "Thank you. We’ve received your details and will be in touch within one business day.",
  };
}
