import { TopicList } from "@/components/controls/TopicList";
import { topics } from "@/data/topics";
import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Motion } from "@/enums/Motion";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { TopicGroup } from "@/enums/TopicGroup";
import { Typography } from "@/enums/Typography";
import { topicDrawerId } from "@/lib/topicDrawerId";
import type { TopicDrawerProps } from "@/types/TopicDrawerProps";

/** A native popover: the browser closes it on Escape and on a click outside. */
export function TopicDrawer({ followed }: TopicDrawerProps) {
  return (
    <div
      id={topicDrawerId}
      popover="auto"
      role="dialog"
      aria-labelledby={`${topicDrawerId}-title`}
      className={`fixed z-20 inset-y-0 right-0 left-auto h-dvh w-full overflow-y-auto overscroll-contain sm:w-96 ${Color.Page} ${Color.Backdrop} ${Rule.Edge} ${Motion.Drawer}`}
    >
      <div className={`flex flex-col ${Gap.Wide} ${Spacing.Drawer}`}>
        <div className={`flex items-center justify-between ${Gap.Medium}`}>
          <h2 id={`${topicDrawerId}-title`} className={Typography.Band}>
            Topics
          </h2>
          <button
            type="button"
            popoverTarget={topicDrawerId}
            popoverTargetAction="hide"
            className={`${Typography.Control} ${Color.HoverHighlight} ${Spacing.Choice}`}
          >
            Close
          </button>
        </div>
        <p>Follow the topics you care about, then choose Following to see only those.</p>
        <TopicList
          title="Just out"
          topics={topics.filter((topic) => topic.group === TopicGroup.Releases)}
          followed={followed}
        />
        <TopicList
          title="In the news"
          topics={topics.filter((topic) => topic.group === TopicGroup.News)}
          followed={followed}
        />
      </div>
    </div>
  );
}
