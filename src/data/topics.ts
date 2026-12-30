import { Topic } from "@/enums/Topic";
import { TopicGroup } from "@/enums/TopicGroup";
import type { TopicInfo } from "@/types/TopicInfo";

export const topics: readonly TopicInfo[] = [
  { id: Topic.World, name: "World", group: TopicGroup.News },
  { id: Topic.ArtificialIntelligence, name: "AI", group: TopicGroup.News },
  { id: Topic.Technology, name: "Technology", group: TopicGroup.News },
  { id: Topic.Science, name: "Science", group: TopicGroup.News },
  { id: Topic.Business, name: "Business", group: TopicGroup.News },
  { id: Topic.Sports, name: "Sports", group: TopicGroup.News },
  { id: Topic.Culture, name: "Culture", group: TopicGroup.News },
  { id: Topic.Film, name: "Film", group: TopicGroup.Releases },
  { id: Topic.Television, name: "TV", group: TopicGroup.Releases },
  { id: Topic.Games, name: "Games", group: TopicGroup.Releases },
  { id: Topic.Music, name: "Music", group: TopicGroup.Releases },
  { id: Topic.Books, name: "Books", group: TopicGroup.Releases },
  { id: Topic.Software, name: "Software", group: TopicGroup.Releases },
];
