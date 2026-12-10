/**
 * Booking rules used by the demo availability service. In Phase 5 availability
 * comes from the API (studio hours, blackout dates, existing bookings).
 */
export const bookingConfig = {
  /** Days of week the studio takes sessions (0 = Sunday). */
  openWeekdays: [1, 2, 3, 4, 5, 6] as readonly number[],
  /** Session start times (24h, studio local time). */
  slotTimes: ["10:00", "11:30", "13:30", "15:00", "16:30"] as readonly string[],
  /** Earliest bookable day, counted from today. */
  minLeadDays: 2,
  /** How far ahead requests can be made. */
  maxAdvanceDays: 90,
  timeZoneLabel: "India Standard Time (IST)",
} as const;
