import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { fetchStories } from "@/lib/fetchStories";
import { rssSample } from "./fixtures/rssSample";
import { testFeed } from "./fixtures/testFeed";

beforeEach(async () => {
  const folder = await mkdtemp(join(tmpdir(), "edition-"));

  vi.spyOn(process, "cwd").mockReturnValue(folder);
  vi.spyOn(console, "error").mockReturnValue();
  vi.useFakeTimers({ toFake: ["Date"], now: Date.parse("2026-12-30T08:00:00Z") });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("asks a feed again only after 15 minutes, and then only for changes", async () => {
  const answer = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(rssSample, { headers: { etag: '"v1"' } }))
    .mockResolvedValueOnce(new Response(null, { status: 304 }));

  vi.stubGlobal("fetch", answer);

  const first = await fetchStories(testFeed.url, [testFeed]);

  expect(first).toHaveLength(1);
  expect(await fetchStories(testFeed.url, [testFeed])).toEqual(first);
  expect(answer).toHaveBeenCalledTimes(1);

  vi.setSystemTime(Date.parse("2026-12-30T08:16:00Z"));

  expect(await fetchStories(testFeed.url, [testFeed])).toEqual(first);
  expect(answer).toHaveBeenCalledTimes(2);
  expect(new Headers(answer.mock.calls[1]?.[1]?.headers).get("if-none-match")).toBe('"v1"');
});

test("uses the last good copy when a feed is down or sends something else", async () => {
  const answer = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(rssSample))
    .mockResolvedValueOnce(new Response("down", { status: 503 }))
    .mockResolvedValueOnce(new Response("<html>Please wait</html>"));

  vi.stubGlobal("fetch", answer);

  const first = await fetchStories(testFeed.url, [testFeed]);

  vi.setSystemTime(Date.parse("2026-12-30T09:00:00Z"));

  expect(await fetchStories(testFeed.url, [testFeed])).toEqual(first);
  expect(await fetchStories(testFeed.url, [testFeed])).toEqual(first);
  expect(answer).toHaveBeenCalledTimes(3);
});

test("names the status when a server answers with something other than a feed", async () => {
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(new Response("", { status: 202 })));

  expect(await fetchStories(testFeed.url, [testFeed])).toEqual([]);
  expect(console.error).toHaveBeenCalledWith(expect.stringContaining("HTTP 202"));
});

test("leaves out a feed that is down and has no copy yet", async () => {
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(new Error("offline")));

  expect(await fetchStories(testFeed.url, [testFeed])).toEqual([]);
});
