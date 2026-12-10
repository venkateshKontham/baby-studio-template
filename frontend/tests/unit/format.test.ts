import { describe, expect, it } from "vitest";

import {
  formatDateKey,
  formatDuration,
  formatPrice,
  formatTime,
  parseDateKey,
  toDateKey,
} from "@/lib/format";

describe("format helpers", () => {
  it("formats INR prices with Indian grouping", () => {
    expect(formatPrice(118500)).toBe("₹1,18,500");
  });

  it("formats durations", () => {
    expect(formatDuration(90)).toBe("1 hr 30 min");
    expect(formatDuration(120)).toBe("2 hrs");
    expect(formatDuration(45)).toBe("45 min");
  });

  it("formats 24h slot times", () => {
    expect(formatTime("14:30")).toBe("2:30 pm");
    expect(formatTime("10:00")).toBe("10:00 am");
  });

  it("round-trips date keys without timezone drift", () => {
    expect(toDateKey(parseDateKey("2026-03-01"))).toBe("2026-03-01");
    expect(formatDateKey("2026-12-25")).toContain("25");
  });
});
