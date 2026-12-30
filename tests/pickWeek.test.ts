import { expect, test } from "vitest";
import { pickWeek } from "@/lib/pickWeek";
import { createStory } from "./fixtures/createStory";

test("drops old, future and repeated stories and sorts the rest", () => {
  const stories = pickWeek(
    [
      createStory({ title: "older", publishedAt: "2026-12-28T00:00:00.000Z" }),
      createStory({ title: "Newer", publishedAt: "2026-12-29T00:00:00.000Z" }),
      createStory({ title: "newer", publishedAt: "2026-12-28T12:00:00.000Z" }),
      createStory({ title: "future", publishedAt: "2027-01-05T00:00:00.000Z" }),
      createStory({ title: "ancient", publishedAt: "2026-12-01T00:00:00.000Z" }),
    ],
    Date.parse("2026-12-30T00:00:00.000Z"),
  );

  expect(stories.map((story) => story.title)).toEqual(["Newer", "older"]);
});
