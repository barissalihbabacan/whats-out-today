import { Theme } from "@/enums/Theme";

/** The reader's own choice, or the system's theme when there is none yet. */
export function readTheme(): Theme {
  const chosen = Object.values(Theme).find((theme) => theme === document.documentElement.dataset.theme);

  return chosen ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? Theme.Dark : Theme.Light);
}
