import { z } from "zod";

/**
 * Shared form schemas. The same rules will be mirrored by the FastAPI
 * Pydantic models in Phase 5; the frontend check is for UX, not security.
 */

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6-9. Spaces and dashes allowed. */
export const INDIAN_MOBILE_PATTERN = /^(?:\+?91|0)?[6-9]\d{9}$/;

export function normalizeIndianMobile(value: string): string | null {
  const compact = value.replace(/[\s()-]/g, "");
  if (!INDIAN_MOBILE_PATTERN.test(compact)) return null;
  return `+91${compact.slice(-10)}`;
}

export const indianMobileSchema = z
  .string()
  .trim()
  .min(1, "Please enter your mobile number")
  .refine(
    (v) => normalizeIndianMobile(v) !== null,
    "Enter a valid 10-digit Indian mobile number (e.g. 98xxxxxxxx)",
  )
  .transform((v) => normalizeIndianMobile(v) as string);

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Please enter your email address")
  .pipe(z.email("Enter a valid email address"));

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name")
  .max(80, "Name is too long")
  .regex(/^[\p{L}\p{M} .'-]+$/u, "Name can contain letters, spaces, dots, apostrophes and hyphens");

export const customerDetailsSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  phone: indianMobileSchema,
  babyAge: z.string().trim().max(60, "Keep this under 60 characters").optional().default(""),
  notes: z.string().trim().max(1000, "Notes must be under 1000 characters").optional().default(""),
  consent: z.literal(true, { error: "Please confirm you have read the privacy policy" }),
});

export type CustomerDetailsInput = z.input<typeof customerDetailsSchema>;
export type CustomerDetails = z.output<typeof customerDetailsSchema>;

export const contactFormSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || normalizeIndianMobile(v) !== null,
      "Enter a valid 10-digit Indian mobile number",
    )
    .transform((v) => (v === "" ? "" : (normalizeIndianMobile(v) as string))),
  subject: z.enum(["booking", "pricing", "gift", "other"], { error: "Choose a subject" }),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000, "Message is too long"),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

/** Flattens a ZodError into { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
