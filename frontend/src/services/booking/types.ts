import type { CustomerDetails } from "@/lib/validation";
import type { CategorySlug } from "@/content/types";

/**
 * Booking service contract. The UI depends only on this interface, so the
 * demo adapter can be swapped for the FastAPI adapter in Phase 5 without
 * touching components (see services/booking/index.ts).
 */

export interface TimeSlot {
  /** "HH:mm" in studio local time. */
  time: string;
  available: boolean;
}

export interface BookingRequest {
  category: CategorySlug;
  packageId: string;
  /** "YYYY-MM-DD" */
  date: string;
  /** "HH:mm" */
  time: string;
  customer: CustomerDetails;
}

export type BookingResult =
  | {
      ok: true;
      reference: string;
      status: "pending";
      /** "demo" means nothing was sent or stored. */
      mode: "demo" | "live";
    }
  | { ok: false; code: "slot_unavailable" | "validation" | "network" | "unknown"; message: string };

export interface BookingService {
  readonly mode: "demo" | "live";
  getAvailableSlots(date: string, packageId: string): Promise<TimeSlot[]>;
  submitBooking(request: BookingRequest): Promise<BookingResult>;
}
