import { expect, test } from "vitest";
import { Period } from "@/enums/Period";
import { isInPeriod } from "@/lib/isInPeriod";
import { createStory } from "./fixtures/createStory";

test("today follows the reader's time zone, not UTC", () => {
  const story = createStory({ publishedAt: "2026-12-29T22:11:00.000Z" });

  expect(isInPeriod(story, Period.Today, { today: "2026-12-30", timeZone: "Europe/Istanbul" })).toBe(true);
  expect(isInPeriod(story, Period.Today, { today: "2026-12-30", timeZone: "UTC" })).toBe(false);
});

test("this week is today and the six days before it", () => {
  const clock = { today: "2027-01-02", timeZone: "UTC" };

  expect(isInPeriod(createStory({ publishedAt: "2026-12-27T00:00:00.000Z" }), Period.Week, clock)).toBe(true);
  expect(isInPeriod(createStory({ publishedAt: "2026-12-26T23:59:00.000Z" }), Period.Week, clock)).toBe(false);
});
