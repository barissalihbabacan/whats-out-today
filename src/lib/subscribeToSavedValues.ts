import { savedValueEvent } from "@/lib/savedValueEvent";

/** The storage event covers other tabs; our own event covers this one. */
export function subscribeToSavedValues(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(savedValueEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(savedValueEvent, onChange);
  };
}
