import Link from "next/link";
import { Typography } from "@/enums/Typography";
import { toStoryPath } from "@/lib/toStoryPath";
import type { StoryLinkProps } from "@/types/StoryLinkProps";

/** A page can list a hundred stories, so none is fetched before it is asked for. */
export function StoryLink({ story }: StoryLinkProps) {
  return (
    <Link href={toStoryPath(story.slug)} prefetch={false} className={Typography.Link}>
      {story.title}
    </Link>
  );
}
