/**
 * WhatsApp click-to-chat helpers (https://wa.me/<number>?text=<message>).
 * The number is always supplied by configuration; nothing is hardcoded.
 */

/** Returns digits-only international number (8-15 digits, E.164 length) or null. */
export function normalizeWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "").replace(/^00/, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryContext {
  category?: string;
  packageName?: string;
  page?: string;
}

/** Pre-filled enquiry text. Contains no personal data of the visitor. */
export function buildEnquiryMessage({ category, packageName, page }: EnquiryContext = {}): string {
  const lines = ["Hello Baby Studio! I'd like to know more about a photoshoot."];
  if (category) lines.push(`Session type: ${category}`);
  if (packageName) lines.push(`Package: ${packageName}`);
  if (page) lines.push(`(Sent from: ${page})`);
  return lines.join("\n");
}
