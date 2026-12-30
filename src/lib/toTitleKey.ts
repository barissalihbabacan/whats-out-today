/** Titles that differ only in letter case or disc format count as the same story. */
export function toTitleKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/\b4k\b|\(blu-ray\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
