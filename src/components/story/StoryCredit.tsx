import { licenses } from "@/data/licenses";
import { Color } from "@/enums/Color";
import { Typography } from "@/enums/Typography";
import type { StoryCreditProps } from "@/types/StoryCreditProps";

export function StoryCredit({ authors, source, license }: StoryCreditProps) {
  const { name, url } = licenses[license];

  return (
    <p className={`${Typography.Control} ${Color.Faded}`}>
      Text by {authors === "" ? source : `${authors}, ${source}`}. Shown in part under{" "}
      <a href={url} rel="license" className={`underline ${Typography.Link}`}>
        {name}
      </a>
      .
    </p>
  );
}
