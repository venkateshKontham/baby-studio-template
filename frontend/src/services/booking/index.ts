import { DemoBookingService } from "./demo-booking-service";
import type { BookingService } from "./types";

export type { BookingRequest, BookingResult, BookingService, TimeSlot } from "./types";

/**
 * Service factory. Phase 2 ships only the demo adapter. Phase 5 adds an
 * `ApiBookingService` (calling `${NEXT_PUBLIC_API_BASE_URL}/api/v1/bookings`)
 * and selects it here; no component changes are required.
 */
let instance: BookingService | null = null;

export function getBookingService(): BookingService {
  instance ??= new DemoBookingService();
  return instance;
}
