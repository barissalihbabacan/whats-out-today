import { expect, test } from "vitest";
import { parseFeed } from "@/lib/parseFeed";
import { atomSample } from "./fixtures/atomSample";
import { rssSample } from "./fixtures/rssSample";
import { testFeed } from "./fixtures/testFeed";

test("reads RSS, decodes text and drops entries without a date or a safe link", () => {
  expect(parseFeed(rssSample, testFeed)).toEqual([
    {
      slug: expect.stringMatching(/^tom-jerrys-return-[0-9a-f]{8}$/) as string,
      title: "Tom & Jerry\u2019s return",
      url: "https://example.com/a?x=1&copy=2",
      summary: "First & foremost. Second.",
      excerpt: "First & foremost. Second.",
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
