import { dayLength } from "@/lib/dayLength";

/** Where the last 24 hours begin. It moves once an hour, so stories do not shift while someone reads. */
export function toDayAgo(moment: Date): string {
  const hourLength = dayLength / 24;

  return new Date(Math.ceil(moment.getTime() / hourLength) * hourLength - dayLength).toISOString();
}
