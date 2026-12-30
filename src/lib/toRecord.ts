import type { UnknownRecord } from "@/types/UnknownRecord";

export function toRecord(value: unknown): UnknownRecord {
  return typeof value === "object" && value !== null ? { ...value } : {};
}
