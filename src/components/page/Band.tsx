import { TopicColumn } from "@/components/page/TopicColumn";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { BandProps } from "@/types/BandProps";

export function Band({ title, sections, clock }: BandProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <section aria-label={title} className={`overflow-hidden ${Rule.Heavy} ${Spacing.Band}`}>
      <h2 className={`${Typography.Band} ${Spacing.BandTitle}`}>{title}</h2>
      <div
        className={`grid ${sections.length > 3 ? Columns.Many : Columns.Few} ${Gap.Row} ${Spacing.ColumnPull}`}
      >
        {sections.map((section) => (
          <TopicColumn key={section.topic.id} section={section} clock={clock} />
        ))}
      </div>
    </section>
  );
}
