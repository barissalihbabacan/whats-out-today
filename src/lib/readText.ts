import { toList } from "@/lib/toList";
import { toRecord } from "@/lib/toRecord";

export function readText(value: unknown): string {
  const first = toList(value)[0];

  if (typeof first === "string") {
    return first;
  }

  const text = toRecord(first)["#text"];

  return typeof text === "string" ? text : "";
}
