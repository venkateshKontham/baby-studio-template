import { describe, expect, it } from "vitest";

import { buildEnquiryMessage, buildWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/whatsapp";

// Numbers below are obviously fictional test fixtures (repeated digits), never real contacts.
describe("normalizeWhatsAppNumber", () => {
  it("returns null for empty or invalid input", () => {
    expect(normalizeWhatsAppNumber("")).toBeNull();
    expect(normalizeWhatsAppNumber(undefined)).toBeNull();
    expect(normalizeWhatsAppNumber("12345")).toBeNull();
    expect(normalizeWhatsAppNumber("0000000000")).toBeNull();
    expect(normalizeWhatsAppNumber("not a number")).toBeNull();
  });

  it("strips formatting, + and a leading 00", () => {
    expect(normalizeWhatsAppNumber("+91 00000 00000".replace(/0/g, "1"))).toBe("911111111111");
    expect(normalizeWhatsAppNumber("0091-1111-111111")).toBe("911111111111");
  });
});

describe("buildWhatsAppUrl", () => {
  it("builds a wa.me link with an encoded message", () => {
    const url = buildWhatsAppUrl("911111111111", "Hi! Newborn & family? 50% off #1");
    expect(url).toBe("https://wa.me/911111111111?text=Hi!%20Newborn%20%26%20family%3F%2050%25%20off%20%231");
    expect(new URL(url).searchParams.get("text")).toBe("Hi! Newborn & family? 50% off #1");
  });
});

describe("buildEnquiryMessage", () => {
  it("includes category, package and page context when provided", () => {
    const msg = buildEnquiryMessage({
      category: "Newborn Photography",
      packageName: "Signature Newborn",
      page: "Packages",
    });
    expect(msg).toContain("Newborn Photography");
    expect(msg).toContain("Signature Newborn");
  });

  it("produces a generic message without context", () => {
    expect(buildEnquiryMessage().length).toBeGreaterThan(10);
  });
});
