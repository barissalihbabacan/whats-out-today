import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Radius } from "@/enums/Radius";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { TopicListProps } from "@/types/TopicListProps";

export function TopicList({ title, topics, followed }: TopicListProps) {
  return (
    <section aria-label={title}>
      <h3 className={`${Typography.Topic} ${Spacing.TopicTitle}`}>{title}</h3>
      <ul>
        {topics.map((topic) => {
          const isFollowed = followed.topics.has(topic.id);

          return (
            <li key={topic.id} className={Rule.Hairline}>
              <button
                type="button"
                aria-pressed={isFollowed}
                onClick={() => {
                  followed.toggle(topic.id);
                }}
                className={`flex w-full items-center ${Gap.Medium} ${Typography.Control} ${Spacing.Row}`}
              >
                <span
                  aria-hidden="true"
                  className={`${Spacing.Dot} ${Radius.Full} ${Rule.Outline} ${isFollowed ? Color.Followed : Color.Unfollowed}`}
                />
                <span className="flex grow">{topic.name}</span>
                <span aria-hidden="true" className={isFollowed ? Color.Strong : Color.Faded}>
                  {isFollowed ? "Following" : "Follow"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
