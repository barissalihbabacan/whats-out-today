import { readSponsorRequest } from "@/lib/readSponsorRequest";
import { sponsorRequestLife } from "@/lib/sponsorRequestLife";
import { sponsorTrapField } from "@/lib/sponsorTrapField";
import type { SponsorContext } from "@/types/SponsorContext";

export async function receiveSponsorRequest({ request, env }: SponsorContext): Promise<Response> {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }

  if (Number(request.headers.get("content-length") ?? Infinity) > 32_000) {
    return new Response(null, { status: 413 });
  }

  const form = await request.formData().catch(() => undefined);
  const sponsorRequest = form === undefined ? undefined : readSponsorRequest(form);

  if (form === undefined || sponsorRequest === undefined) {
    return new Response(null, { status: 400 });
  }

  if (form.get(sponsorTrapField) !== "") {
    return new Response(null, { status: 204 });
  }

  if (env.SPONSOR_REQUESTS === undefined) {
    console.error("The SPONSOR_REQUESTS binding is missing, so the message could not be kept.");

    return new Response(null, { status: 503 });
  }

  const receivedAt = new Date().toISOString();

  await env.SPONSOR_REQUESTS.put(
    `${receivedAt} ${crypto.randomUUID()}`,
    JSON.stringify({ receivedAt, ...sponsorRequest }),
    { expirationTtl: sponsorRequestLife },
  );

  return new Response(null, { status: 204 });
}
