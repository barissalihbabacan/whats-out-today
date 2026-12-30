import { expect, test, vi } from "vitest";
import { receiveSponsorRequest } from "@/lib/receiveSponsorRequest";
import { sponsorTrapField } from "@/lib/sponsorTrapField";
import type { SponsorStore } from "@/types/SponsorStore";
import { createSponsorCall } from "./fixtures/createSponsorCall";

test("keeps a complete message for a year", async () => {
  const put = vi.fn<SponsorStore["put"]>().mockResolvedValue();
  const response = await receiveSponsorRequest({ request: createSponsorCall({}), env: { SPONSOR_REQUESTS: { put } } });
  const [key, value, options] = put.mock.calls[0] ?? [];

  expect(response.status).toBe(204);
  expect(key).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  expect(JSON.parse(value ?? "")).toMatchObject({ name: "Ada", email: "ada@example.com", company: "", message: "Hi" });
  expect(options).toEqual({ expirationTtl: 31_536_000 });
});

test.each([
  ["a wrong email", { email: "ada" }, 400],
  ["no message", { message: "  " }, 400],
  ["a message that is too long", { message: "a".repeat(2001) }, 400],
  ["a filled trap", { [sponsorTrapField]: "123" }, 204],
])("does not keep %s", async (_name, fields, status) => {
  const put = vi.fn<SponsorStore["put"]>();
  const response = await receiveSponsorRequest({
    request: createSponsorCall(fields),
    env: { SPONSOR_REQUESTS: { put } },
  });

  expect(response.status).toBe(status);
  expect(put).not.toHaveBeenCalled();
});

test("refuses other sites and says so when storage is not set up", async () => {
  vi.spyOn(console, "error").mockReturnValue();

  const foreign = await receiveSponsorRequest({ request: createSponsorCall({}, "https://other.example"), env: {} });
  const unset = await receiveSponsorRequest({ request: createSponsorCall({}), env: {} });

  expect([foreign.status, unset.status]).toEqual([403, 503]);
});
