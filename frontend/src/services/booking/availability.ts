import { bookingConfig } from "@/config/booking";
import { parseDateKey, toDateKey } from "@/lib/format";

/** Calendar rules shared by the date picker and the demo service. */

export function bookingWindow(today: Date = new Date()): { min: string; max: string } {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + bookingConfig.minLeadDays);
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + bookingConfig.maxAdvanceDays);
  return { min: toDateKey(start), max: toDateKey(end) };
}

export function isBookableDate(dateKey: string, today: Date = new Date()): boolean {
  const { min, max } = bookingWindow(today);
  if (dateKey < min || dateKey > max) return false;
  return bookingConfig.openWeekdays.includes(parseDateKey(dateKey).getDay());
}

/** Small deterministic hash so demo availability is stable between renders. */
export function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
