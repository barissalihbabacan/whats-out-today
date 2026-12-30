import { useState } from "react";
import { StoryItem } from "@/components/story/StoryItem";
import { Rows } from "@/enums/Rows";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { columnLength } from "@/lib/columnLength";
import { openColumnLength } from "@/lib/openColumnLength";
import type { TopicColumnProps } from "@/types/TopicColumnProps";

/** Shares the band's rows, so the lines between stories meet across all columns. */
export function TopicColumn({ section, clock }: TopicColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { topic } = section;
  const stories = section.stories.slice(0, openColumnLength);
  const hiddenCount = stories.length - columnLength;

  return (
    <section
      aria-labelledby={topic.id}
      className={`grid min-w-0 grid-cols-1 ${isOpen ? Rows.OpenColumn : Rows.Column} ${Rule.Column} ${Spacing.Column} ${Spacing.ColumnEnd}`}
    >
      <h3 id={topic.id} className={`${Typography.Topic} ${Spacing.TopicTitle}`}>
        {topic.name}
      </h3>
      <ul className={`grid grid-cols-1 ${isOpen ? Rows.OpenList : Rows.List}`}>
        {(isOpen ? stories : stories.slice(0, columnLength)).map((story) => (
          <StoryItem key={story.slug} story={story} clock={clock} />
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
          className={`justify-self-start ${Typography.Control} ${Typography.Link}`}
        >
          {isOpen ? "Show fewer" : `Show ${String(hiddenCount)} more`}
        </button>
      )}
    </section>
  );
}
