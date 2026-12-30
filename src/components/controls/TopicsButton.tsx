import { Color } from "@/enums/Color";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { topicDrawerId } from "@/lib/topicDrawerId";
import type { TopicsButtonProps } from "@/types/TopicsButtonProps";

export function TopicsButton({ label, isHighlighted = false }: TopicsButtonProps) {
  return (
    <button
      type="button"
      popoverTarget={topicDrawerId}
      className={`${Typography.Control} ${isHighlighted ? `${Color.Highlight} ${Spacing.Button}` : `${Color.HoverHighlight} ${Rule.Outline} ${Spacing.Choice}`}`}
    >
      {label}
    </button>
  );
}
