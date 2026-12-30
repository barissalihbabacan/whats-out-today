import { SendState } from "@/enums/SendState";

export async function sendSponsorRequest(form: FormData): Promise<SendState> {
  try {
    const response = await fetch("/api/sponsor", { method: "POST", body: form });

    return response.ok ? SendState.Sent : SendState.Failed;
  } catch {
    return SendState.Failed;
  }
}
