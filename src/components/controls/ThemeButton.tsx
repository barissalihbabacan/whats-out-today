"use client";

import { ThemeIcon } from "@/components/controls/ThemeIcon";
import { Color } from "@/enums/Color";
import { SavedIn } from "@/enums/SavedIn";
import { Spacing } from "@/enums/Spacing";
import { Theme } from "@/enums/Theme";
import { readTheme } from "@/lib/readTheme";
import { saveValue } from "@/lib/saveValue";
import { spreadTheme } from "@/lib/spreadTheme";
import { themeKey } from "@/lib/themeKey";

export function ThemeButton() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      onClick={(event) => {
        const theme = readTheme() === Theme.Dark ? Theme.Light : Theme.Dark;
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();

        saveValue(SavedIn.Browser, themeKey, theme);
        void spreadTheme(theme, { x: left + width / 2, y: top + height / 2 });
      }}
      className={`flex items-center ${Color.HoverHighlight} ${Spacing.Choice}`}
    >
      <ThemeIcon />
    </button>
  );
}
