import { useState } from "react";
import { StoryItem } from "@/components/story/StoryItem";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { columnLength } from "@/lib/columnLength";
import type { TopicColumnProps } from "@/types/TopicColumnProps";

export function TopicColumn({ section, clock }: TopicColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { topic, stories } = section;
  const hiddenCount = stories.length - columnLength;

  return (
    <section
      aria-labelledby={topic.id}
      className={`flex min-w-0 flex-col items-start ${Gap.Small} ${Rule.Column} ${Spacing.Column}`}
    >
      <h3 id={topic.id} className={Typography.Topic}>
        {topic.name}
      </h3>
      <ul className="w-full">
        {(isOpen ? stories : stories.slice(0, columnLength)).map((story) => (
          <StoryItem key={story.id} story={story} clock={clock} />
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
          className={`${Typography.Control} ${Typography.Link}`}
        >
          {isOpen ? "Show fewer" : `Show ${String(hiddenCount)} more`}
        </button>
      )}
    </section>
  );
}
