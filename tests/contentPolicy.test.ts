import { expect, test } from "vitest";
import { insertContentPolicy } from "@/lib/insertContentPolicy";
import { toSafeJson } from "@/lib/toSafeJson";

test("allows only the inline scripts a page was built with", () => {
  const page = insertContentPolicy(
    '<html><head><meta charSet="utf-8"/><script src="/a.js"></script></head><body><script>alert(1)</script></body></html>',
  );

  expect(page).toMatch(/^<html><head><meta charSet="utf-8"\/><meta http-equiv="Content-Security-Policy"/);
  expect(page).toContain("script-src 'self' 'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI=';");
  expect(page).not.toContain("unsafe-inline");
});

test("stops the build when a page has an unexpected start", () => {
  expect(() => insertContentPolicy("<html><body></body></html>")).toThrow();
});

test("text in structured data can't close its script element", () => {
  expect(toSafeJson({ name: "</script><script>alert(1)</script>" })).not.toContain("<");
});
