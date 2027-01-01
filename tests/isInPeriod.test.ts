import { expect, test } from "vitest";
import { Period } from "@/enums/Period";
import { isInPeriod } from "@/lib/isInPeriod";
import { toDayAgo } from "@/lib/toDayAgo";
import { createStory } from "./fixtures/createStory";

test("today is the last 24 hours, also just after midnight", () => {
  const clock = { today: "2026-12-30", dayAgo: toDayAgo(new Date("2026-12-29T21:15:00.000Z")), timeZone: "Europe/Istanbul" };

  expect(clock.dayAgo).toBe("2026-12-28T22:00:00.000Z");
  expect(isInPeriod(createStory({ publishedAt: "2026-12-28T22:00:00.000Z" }), Period.Today, clock)).toBe(true);
  expect(isInPeriod(createStory({ publishedAt: "2026-12-28T21:59:59.000Z" }), Period.Today, clock)).toBe(false);
});

test("this week is today and the six days before it", () => {
  const clock = { today: "2027-01-02", dayAgo: "2027-01-01T12:00:00.000Z", timeZone: "UTC" };

  expect(isInPeriod(createStory({ publishedAt: "2026-12-27T00:00:00.000Z" }), Period.Week, clock)).toBe(true);
  expect(isInPeriod(createStory({ publishedAt: "2026-12-26T23:59:00.000Z" }), Period.Week, clock)).toBe(false);
});
