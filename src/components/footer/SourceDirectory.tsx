import { topics } from "@/data/topics";
import { Color } from "@/enums/Color";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { listSources } from "@/lib/listSources";

export function SourceDirectory() {
  return (
    <section aria-label="Sources" className={`${Rule.Thin} ${Spacing.FooterBand}`}>
      <h2 className={`${Typography.Topic} ${Spacing.BandTitle}`}>Where the stories come from</h2>
      <dl className={`grid ${Columns.Directory} ${Gap.Wide}`}>
        {topics.map((topic) => (
          <div key={topic.id}>
            <dt className={Typography.Control}>{topic.name}</dt>
            {listSources(topic.id).map((source) => (
              <dd key={source.name} className={Color.Faded}>
                <a href={source.site} className={Typography.Link}>
                  {source.name}
                </a>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}
