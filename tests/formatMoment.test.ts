import { expect, test } from "vitest";
import { formatMoment } from "@/lib/formatMoment";

test("shows the hour for the last 24 hours and the day for older stories", () => {
  const clock = { today: "2026-12-30", dayAgo: "2026-12-28T22:00:00.000Z", timeZone: "Europe/Istanbul" };

  expect(formatMoment("2026-12-29T20:14:00.000Z", clock)).toBe("23:14");
  expect(formatMoment("2026-12-28T20:14:00.000Z", clock)).toBe("Mon, Dec 28");
});
