import { describe, expect, it } from "vitest";
import { dailyActivity } from "./activity";

describe("dailyActivity", () => {
  it("groups by the Indian calendar day and keeps empty days", () => {
    const now = new Date("2026-12-26T12:00:00Z");
    // 20:00 UTC on the 25th is already the 26th in India.
    const days = dailyActivity(["2026-12-25T20:00:00Z", "2026-12-01T00:00:00Z"], ["2026-12-24T06:00:00Z"], 3, now);
    expect(days.map((d) => [d.key, d.messages, d.signups])).toEqual([
      ["2026-12-24", 0, 1],
      ["2026-12-25", 0, 0],
      ["2026-12-26", 1, 0],
    ]);
  });
});
