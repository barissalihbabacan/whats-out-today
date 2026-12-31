/** JSON for a script element: without "<", no text in it can close the element. */
export function toSafeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, String.raw`\u003c`);
}
