import { expect, test } from "vitest";
import { topics } from "@/data/topics";
import { Topic } from "@/enums/Topic";
import { layOutPage } from "@/lib/layOutPage";
import { createStory } from "./fixtures/createStory";

test("puts one story of each leading topic on top and does not repeat it below", () => {
  const layout = layOutPage(
    [
      createStory({ title: "world 1" }),
      createStory({ title: "world 2" }),
      createStory({ title: "film 1", topic: Topic.Film }),
    ],
    topics,
  );

  expect(layout.lead?.title).toBe("world 1");
  expect(layout.seconds.map((story) => story.title)).toEqual(["film 1"]);
  expect(layout.sections.map((section) => section.stories.map((story) => story.title))).toEqual([["world 2"]]);
  expect(layout.quietTopics).toHaveLength(10);
});

test("takes turns between sources", () => {
  const layout = layOutPage(
    ["A", "A", "A", "B"].map((source, index) => createStory({ source, title: `${source}${String(index)}` })),
    topics,
  );

  expect([layout.lead, ...(layout.sections[0]?.stories ?? [])].map((story) => story?.title)).toEqual(["A0", "B3", "A1", "A2"]);
});
