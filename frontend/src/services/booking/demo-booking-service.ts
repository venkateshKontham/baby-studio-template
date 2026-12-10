import { bookingConfig } from "@/config/booking";
import { getPackage } from "@/content/packages";
import { customerDetailsSchema } from "@/lib/validation";

import { isBookableDate, stableHash } from "./availability";
import type { BookingRequest, BookingResult, BookingService, TimeSlot } from "./types";

/**
 * DEMO adapter. It validates input and simulates network latency, but it does
 * NOT send, store or reserve anything. The UI tells the visitor so explicitly.
 * Some slots are marked unavailable (deterministically) to demonstrate the UI.
 */
export class DemoBookingService implements BookingService {
  readonly mode = "demo" as const;

  constructor(private readonly latencyMs = 600) {}

  async getAvailableSlots(date: string, packageId: string): Promise<TimeSlot[]> {
    await this.delay(this.latencyMs / 2);
    if (!isBookableDate(date)) return [];
    return bookingConfig.slotTimes.map((time) => ({
      time,
      available: stableHash(`${date}|${time}|${packageId}`) % 4 !== 0,
    }));
  }

  async submitBooking(request: BookingRequest): Promise<BookingResult> {
    await this.delay(this.latencyMs);

    const pkg = getPackage(request.packageId);
    const details = customerDetailsSchema.safeParse(request.customer);
    if (!pkg || pkg.category !== request.category || !details.success) {
      return { ok: false, code: "validation", message: "Some booking details are missing or invalid." };
    }

    const slots = await this.getAvailableSlots(request.date, request.packageId);
    if (!slots.some((s) => s.time === request.time && s.available)) {
      return {
        ok: false,
        code: "slot_unavailable",
        message: "That time is no longer available. Please choose another.",
      };
    }

    const reference = `DEMO-${stableHash(`${request.date}${request.time}${request.customer.email}`).toString(36).toUpperCase().slice(0, 6)}`;
    return { ok: true, reference, status: "pending", mode: "demo" };
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
