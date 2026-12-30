import type { SavedIn } from "@/enums/SavedIn";

export function readSavedValue(savedIn: SavedIn, key: string): string {
  try {
    return window[savedIn].getItem(key) ?? "";
  } catch {
    return "";
  }
}
