import { topics } from "@/data/topics";
import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Radius } from "@/enums/Radius";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { TopicPickerProps } from "@/types/TopicPickerProps";

export function TopicPicker({ followed }: TopicPickerProps) {
  return (
    <div
      role="group"
      aria-label="Follow topics"
      className={`flex flex-wrap items-center ${Gap.Medium} ${Typography.Control} ${Rule.Bottom} ${Spacing.Bar}`}
    >
      <span className={Color.Faded}>Follow</span>
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          aria-pressed={followed.topics.has(topic.id)}
          onClick={() => {
            followed.toggle(topic.id);
          }}
          className={`flex items-center ${Gap.Small} ${Typography.Link}`}
        >
          <span
            aria-hidden="true"
            className={`${Spacing.Dot} ${Radius.Full} ${Rule.Dot} ${followed.topics.has(topic.id) ? Color.Followed : Color.Unfollowed}`}
          />
          {topic.name}
        </button>
      ))}
    </div>
  );
}
