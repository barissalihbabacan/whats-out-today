import { readTimeZone } from "@/lib/readTimeZone";
import { toDayKey } from "@/lib/toDayKey";

export function readToday(): string {
  return toDayKey(new Date(), readTimeZone());
}
