import { useSyncExternalStore } from "react";
import { SavedIn } from "@/enums/SavedIn";
import { readSavedValue } from "@/lib/readSavedValue";
import { saveValue } from "@/lib/saveValue";
import { subscribeToSavedValues } from "@/lib/subscribeToSavedValues";

/** Remembers a choice in this tab, so it is still there when the reader comes back from a story. */
export function useTabChoice<Option extends string>(
  key: string,
  options: readonly Option[],
  fallback: Option,
): readonly [Option, (option: Option) => void] {
  const saved = useSyncExternalStore(
    subscribeToSavedValues,
    () => readSavedValue(SavedIn.Tab, key),
    () => "",
  );

  return [
    options.find((option) => option === saved) ?? fallback,
    (option) => {
      saveValue(SavedIn.Tab, key, option);
    },
  ];
}
