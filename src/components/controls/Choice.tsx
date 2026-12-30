import { Color } from "@/enums/Color";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { ChoiceProps } from "@/types/ChoiceProps";

export function Choice({ label, isActive, onSelect }: ChoiceProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={`${Typography.Control} ${Spacing.Choice} ${isActive ? Color.Highlight : Color.HoverHighlight}`}
    >
      {label}
    </button>
  );
}
