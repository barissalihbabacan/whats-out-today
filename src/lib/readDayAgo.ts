import { toDayAgo } from "@/lib/toDayAgo";

export function readDayAgo(): string {
  return toDayAgo(new Date());
}
