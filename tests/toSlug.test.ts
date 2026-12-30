import { expect, test } from "vitest";
import { toSlug } from "@/lib/toSlug";

test("makes a readable, safe name that differs by address", () => {
  const first = toSlug("Pan\u2019s Labyrinth: \u00c9t\u00e9 / 4K", "https://example.com/1");

  expect(first).toMatch(/^pans-labyrinth-ete-4k-[0-9a-f]{8}$/);
  expect(toSlug("Pan\u2019s Labyrinth: \u00c9t\u00e9 / 4K", "https://example.com/2")).not.toBe(first);
  expect(toSlug("\u65e5\u672c", "https://example.com/3")).toMatch(/^[0-9a-f]{8}$/);
});
