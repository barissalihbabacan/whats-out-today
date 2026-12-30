/** Formats a YYYY-MM-DD day, such as "Wednesday, December 30, 2026". */
export function formatDay(day: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(day),
  );
}
