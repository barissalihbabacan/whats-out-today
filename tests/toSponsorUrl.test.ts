import { expect, test } from "vitest";
import { AdPlacement } from "@/enums/AdPlacement";
import { toSponsorUrl } from "@/lib/toSponsorUrl";

test("marks a sponsor's link and keeps its own parameters", () => {
  expect(toSponsorUrl("https://example.com/offer?id=7#top", AdPlacement.Front)).toBe(
    "https://example.com/offer?id=7&utm_source=whats-out-today&utm_medium=sponsor&utm_campaign=front#top",
  );
});
