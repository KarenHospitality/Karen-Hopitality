"use server";

import { headers } from "next/headers";
import { z } from "zod";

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

  // TODO: Send email via Resend (or transactional email provider) using
  // process.env.RESEND_API_KEY and process.env.CONTACT_TO_EMAIL.
  console.info("[contact] Consultation inquiry received:", {
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    location: parsed.data.location,
  });

  return {
    status: "success",
    message:
      "Thank you. We’ve received your details and will be in touch within one business day.",
  };
}
