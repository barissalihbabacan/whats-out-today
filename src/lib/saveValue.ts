import type { SavedIn } from "@/enums/SavedIn";
import { savedValueEvent } from "@/lib/savedValueEvent";

export function saveValue(savedIn: SavedIn, key: string, value: string): void {
  try {
    window[savedIn].setItem(key, value);
  } catch (error) {
    console.error("The browser refused to save a choice:", error);
  }

  window.dispatchEvent(new Event(savedValueEvent));
}
