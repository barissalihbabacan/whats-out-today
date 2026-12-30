import { Theme } from "@/enums/Theme";
import { themeKey } from "@/lib/themeKey";

/** Runs before the first paint, so a saved theme never flashes in the other one first. */
export const themeScript = `try{const theme=localStorage.getItem(${JSON.stringify(themeKey)});if(${JSON.stringify(Object.values(Theme))}.includes(theme))document.documentElement.dataset.theme=theme}catch{}`;
