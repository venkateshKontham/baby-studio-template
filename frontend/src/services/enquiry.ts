import { contactFormSchema, type ContactFormInput } from "@/lib/validation";

/**
 * Contact enquiry service. Same pattern as bookings: a demo adapter now,
 * the API adapter (`POST /api/v1/enquiries`) in Phase 5.
 */
export type EnquiryResult = { ok: true; mode: "demo" | "live" } | { ok: false; message: string };

export interface EnquiryService {
  readonly mode: "demo" | "live";
  submit(input: ContactFormInput): Promise<EnquiryResult>;
}

class DemoEnquiryService implements EnquiryService {
  readonly mode = "demo" as const;

  async submit(input: ContactFormInput): Promise<EnquiryResult> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const parsed = contactFormSchema.safeParse(input);
    return parsed.success
      ? { ok: true, mode: "demo" }
      : { ok: false, message: "Please check the highlighted fields." };
  }
}

let instance: EnquiryService | null = null;

export function getEnquiryService(): EnquiryService {
  instance ??= new DemoEnquiryService();
  return instance;
}
