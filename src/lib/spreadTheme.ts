import type { Theme } from "@/enums/Theme";
import type { Point } from "@/types/Point";

/** Lets the new theme spread over the page as a circle that starts at the given point. */
export async function spreadTheme(theme: Theme, start: Point): Promise<void> {
  const root = document.documentElement;
  const applyTheme = () => {
    root.dataset.theme = theme;
  };

  if (
    !("startViewTransition" in document) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    applyTheme();

    return;
  }

  const { x, y } = start;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(applyTheme);

  try {
    await transition.ready;
  } catch {
    // The browser skipped the animation; the theme itself has changed.
    return;
  }

  root.animate(
    { clipPath: [`circle(0px at ${String(x)}px ${String(y)}px)`, `circle(${String(radius)}px at ${String(x)}px ${String(y)}px)`] },
    { duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
  );
}
