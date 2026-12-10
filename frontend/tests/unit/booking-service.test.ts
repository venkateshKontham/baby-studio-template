import { describe, expect, it } from "vitest";

import { bookingConfig } from "@/config/booking";
import { toDateKey } from "@/lib/format";
import { bookingWindow, isBookableDate } from "@/services/booking/availability";
import { DemoBookingService } from "@/services/booking/demo-booking-service";

const customer = {
  fullName: "Test Parent",
  email: "parent@example.com",
  phone: "+919876500000",
  babyAge: "",
  notes: "",
  consent: true as const,
};

function nextBookableDate(): string {
  const d = new Date();
  for (let i = bookingConfig.minLeadDays; i < bookingConfig.maxAdvanceDays; i++) {
    const key = toDateKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i));
    if (isBookableDate(key)) return key;
  }
  throw new Error("no bookable date in window");
}

describe("availability rules", () => {
  it("rejects dates inside the lead time and closed weekdays", () => {
    const today = new Date(2026, 0, 5); // a Monday
    expect(isBookableDate("2026-01-05", today)).toBe(false); // today: inside lead time
    expect(isBookableDate("2026-01-11", today)).toBe(false); // Sunday
    expect(isBookableDate("2026-01-08", today)).toBe(true);
    expect(bookingWindow(today)).toEqual({ min: "2026-01-07", max: "2026-04-05" });
  });
});

describe("DemoBookingService", () => {
  const service = new DemoBookingService(0);

  it("is explicitly a demo adapter", () => {
    expect(service.mode).toBe("demo");
  });

  it("returns configured slots, some marked unavailable, deterministically", async () => {
    const date = nextBookableDate();
    const a = await service.getAvailableSlots(date, "newborn-signature");
    const b = await service.getAvailableSlots(date, "newborn-signature");
    expect(a.map((s) => s.time)).toEqual(bookingConfig.slotTimes);
    expect(a).toEqual(b);
  });

  it("returns no slots for an unbookable date", async () => {
    expect(await service.getAvailableSlots("2000-01-01", "newborn-signature")).toEqual([]);
  });

  it("accepts a valid request with a DEMO reference and rejects bad input", async () => {
    const date = nextBookableDate();
    const slot = (await service.getAvailableSlots(date, "newborn-signature")).find((s) => s.available);
    expect(slot).toBeDefined();
    const ok = await service.submitBooking({
      category: "newborn",
      packageId: "newborn-signature",
      date,
      time: slot!.time,
      customer,
    });
    expect(ok).toMatchObject({ ok: true, mode: "demo", status: "pending" });
    if (ok.ok) expect(ok.reference).toMatch(/^DEMO-/);

    const mismatch = await service.submitBooking({
      category: "family",
      packageId: "newborn-signature",
      date,
      time: slot!.time,
      customer,
    });
    expect(mismatch).toMatchObject({ ok: false, code: "validation" });
  });
});
