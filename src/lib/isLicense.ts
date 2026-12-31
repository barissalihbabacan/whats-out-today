import { License } from "@/enums/License";

export function isLicense(value: unknown): value is License {
  return Object.values<unknown>(License).includes(value);
}
