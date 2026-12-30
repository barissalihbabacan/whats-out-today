import { sponsorTrapField } from "@/lib/sponsorTrapField";

export function createSponsorCall(fields: Readonly<Record<string, string>>, origin = "https://paper.example"): Request {
  const body = new FormData();
  const all = { name: "Ada", email: "ada@example.com", message: "Hi", [sponsorTrapField]: "", ...fields };

  for (const [name, value] of Object.entries(all)) {
    body.set(name, value);
  }

  return new Request("https://paper.example/api/sponsor", {
    method: "POST",
    body,
    headers: { origin, "content-length": "500" },
  });
}
