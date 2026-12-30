import { notFound } from "next/navigation";
import { StoryPage } from "@/components/page/StoryPage";
import { findStory } from "@/lib/findStory";
import type { StoryRouteProps } from "@/types/StoryRouteProps";

export { createStoryParams as generateStaticParams } from "@/lib/createStoryParams";
export { createStoryMetadata as generateMetadata } from "@/metadata/createStoryMetadata";

export default async function Page({ params }: StoryRouteProps) {
  const found = await findStory((await params).slug);

  return found === undefined ? notFound() : <StoryPage {...found} />;
}
