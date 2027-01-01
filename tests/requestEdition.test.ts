import { afterEach, expect, test, vi } from "vitest";
import { requestEdition } from "@/lib/requestEdition";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("asks GitHub to publish the main branch", async () => {
  const send = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));

  vi.stubGlobal("fetch", send);
  await requestEdition({ GITHUB_TOKEN: "key" });

  const [address, call] = send.mock.calls[0] ?? [];

  expect(address).toBe(
    "https://api.github.com/repos/barissalihbabacan/whats-out-today/actions/workflows/publish.yml/dispatches",
  );
  expect(call?.method).toBe("POST");
  expect(call?.body).toBe('{"ref":"main"}');
  expect(new Headers(call?.headers).get("authorization")).toBe("Bearer key");
});

test("fails aloud when the token is missing or refused", async () => {
  const send = vi.fn<typeof fetch>().mockResolvedValue(new Response("Bad credentials", { status: 401 }));

  vi.stubGlobal("fetch", send);

  await expect(requestEdition({})).rejects.toThrow("GITHUB_TOKEN");
  expect(send).not.toHaveBeenCalled();
  await expect(requestEdition({ GITHUB_TOKEN: "old" })).rejects.toThrow("401 Bad credentials");
});
