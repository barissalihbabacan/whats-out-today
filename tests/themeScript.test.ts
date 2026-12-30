import { runInNewContext } from "node:vm";
import { expect, test } from "vitest";
import { Theme } from "@/enums/Theme";
import { themeScript } from "@/lib/themeScript";

test.each([
  [Theme.Dark, "dark"],
  [Theme.Light, "light"],
  [null, undefined],
  ["blue", undefined],
])("a saved theme of %s gives the page %s", (saved, expected) => {
  const document = { documentElement: { dataset: { theme: undefined } } };

  runInNewContext(themeScript, { document, localStorage: { getItem: () => saved } });

  expect(document.documentElement.dataset.theme).toBe(expected);
});

test("a browser that blocks storage still shows the page", () => {
  expect(() => {
    runInNewContext(themeScript, { document: {} });
  }).not.toThrow();
});
