import { describe, expect, it } from "vitest";

import {
  contactFormSchema,
  customerDetailsSchema,
  fieldErrors,
  normalizeIndianMobile,
} from "@/lib/validation";

const validCustomer = {
  fullName: "Test Parent",
  email: "parent@example.com",
  phone: "9876500000",
  babyAge: "",
  notes: "",
  consent: true,
};

describe("Indian mobile validation", () => {
  it.each(["9876500000", "+919876500000", "+91 98765 00000", "09876500000", "91-98765-00000"])(
    "accepts %s",
    (phone) => {
      expect(customerDetailsSchema.safeParse({ ...validCustomer, phone }).success).toBe(true);
    },
  );

  it.each(["5876500000", "98765", "98765000001", "abcdefghij", ""])("rejects %s", (phone) => {
    expect(customerDetailsSchema.safeParse({ ...validCustomer, phone }).success).toBe(false);
  });

  it("normalises to +91XXXXXXXXXX", () => {
    expect(normalizeIndianMobile("098765 00000")).toBe("+919876500000");
  });
});

describe("customerDetailsSchema", () => {
  it("requires consent, a name and a valid email", () => {
    const result = customerDetailsSchema.safeParse({
      ...validCustomer,
      consent: false,
      fullName: "",
      email: "nope",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(fieldErrors(result.error)).sort()).toEqual(["consent", "email", "fullName"]);
    }
  });
});

describe("contactFormSchema", () => {
  const valid = {
    fullName: "Test Parent",
    email: "parent@example.com",
    phone: "",
    subject: "booking",
    message: "Hello, I'd like to ask about dates.",
  };

  it("allows an empty optional phone", () => {
    expect(contactFormSchema.safeParse(valid).success).toBe(true);
  });

  it("validates a provided phone and a minimum message length", () => {
    const result = contactFormSchema.safeParse({ ...valid, phone: "123", message: "Hi" });
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(fieldErrors(result.error)).sort()).toEqual(["message", "phone"]);
  });
});
