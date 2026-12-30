import { sponsorFieldLengths } from "@/lib/sponsorFieldLengths";
import type { SponsorRequest } from "@/types/SponsorRequest";

/** Returns undefined when a required field is missing, wrong or too long. */
export function readSponsorRequest(form: FormData): SponsorRequest | undefined {
  const read = (field: keyof SponsorRequest) => {
    const value = form.get(field);

    return typeof value === "string" ? value.trim() : "";
  };
  const request: SponsorRequest = {
    name: read("name"),
    email: read("email"),
    company: read("company"),
    website: read("website"),
    message: read("message"),
  };
  const isComplete =
    request.name !== "" && request.message !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email);
  const isShortEnough = (Object.keys(sponsorFieldLengths) as (keyof SponsorRequest)[]).every(
    (field) => request[field].length <= sponsorFieldLengths[field],
  );

  return isComplete && isShortEnough ? request : undefined;
}
