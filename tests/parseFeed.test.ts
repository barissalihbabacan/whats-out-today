import { expect, test } from "vitest";
import { parseFeed } from "@/lib/parseFeed";
import { atomSample } from "./fixtures/atomSample";
import { fullTextSample } from "./fixtures/fullTextSample";
import { rssSample } from "./fixtures/rssSample";
import { testFeed } from "./fixtures/testFeed";

test("reads RSS, decodes text and drops entries without a date or a safe link", () => {
  expect(parseFeed(rssSample, testFeed)).toEqual([
    {
      slug: expect.stringMatching(/^tom-jerrys-return-[0-9a-f]{8}$/) as string,
      title: "Tom & Jerry\u2019s return",
      url: "https://example.com/a?x=1&copy=2",
      summary: "First & foremost. Second.",
      excerpt: ["First & foremost.", "Second."],
      source: "Test Source",
      topic: "books",
      publishedAt: "2026-12-22T18:00:00.000Z",
    },
  ]);
});

test("reads Atom and picks the page link and the published date", () => {
  expect(parseFeed(atomSample, testFeed)).toMatchObject([
    { url: "https://example.com/essay", publishedAt: "2026-12-30T04:02:36.000Z", summary: "Short." },
  ]);
});

test("leaves the summary out when the feed has no useful one", () => {
  expect(parseFeed(atomSample, { ...testFeed, hasSummary: false })[0]?.summary).toBe("");
});

test("takes the fuller text of the feed, without menus, credits and scripts", () => {
  const [story] = parseFeed(fullTextSample, testFeed);

  expect(story?.summary).toBe("The short version.");
  expect(story?.excerpt).toEqual(["The first full paragraph of the story.", "The second one says a little more."]);
});

test("cuts a full article to its opening paragraphs", () => {
  const long = fullTextSample.replace("The second one", "The second one ".repeat(200));
  const excerpt = parseFeed(long, testFeed)[0]?.excerpt ?? [];

  expect(excerpt).toHaveLength(2);
  expect(excerpt.join("").length).toBeLessThanOrEqual(1501);
});

test("shows at most half of a short article", () => {
  const article = fullTextSample.replace("The second one", "The second one ".repeat(50));
  const excerpt = parseFeed(article, testFeed)[0]?.excerpt ?? [];

  expect(excerpt.join("").length).toBeGreaterThan(300);
  expect(excerpt.join("").length).toBeLessThan(420);
});

test("turns markup and script addresses from a feed into harmless text", () => {
  const hostile = fullTextSample
    .replace("Full text</title>", "&lt;img src=x onerror=alert(1)&gt;Title&lt;script&gt;alert(2)&lt;/script&gt;</title>")
    .replace("The short version.", "<svg onload=alert(3)>Short</svg>");
  const [story] = parseFeed(hostile, testFeed);

  expect(story?.title).toBe("Title");
  expect(story?.summary).toBe("Short");
  expect(parseFeed(hostile.replace("https://example.com/full", "javascript:alert(4)"), testFeed)).toEqual([]);
  expect(parseFeed(hostile.replace("https://example.com/full", "data:text/html,x"), testFeed)).toEqual([]);
});

test("drops the series that a feed leaves out", () => {
  expect(parseFeed(fullTextSample, { ...testFeed, leaveOut: "Full" })).toEqual([]);
  expect(parseFeed(fullTextSample, { ...testFeed, leaveOut: "Other" })).toHaveLength(1);
});
