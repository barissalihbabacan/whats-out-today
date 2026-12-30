import { Color } from "@/enums/Color";

export function Logo() {
  return (
    <svg viewBox="0 0 244 52" className="h-6 w-auto sm:h-7" aria-hidden="true">
      <circle cx="26" cy="26" r="24" className={Color.InkCyan} />
      <circle cx="90" cy="26" r="24" className={Color.InkMagenta} />
      <circle cx="154" cy="26" r="24" className={Color.InkYellow} />
      <circle cx="218" cy="26" r="23" strokeWidth="2" className={Color.InkBlack} />
    </svg>
  );
}
