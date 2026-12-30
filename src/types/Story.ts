import type { Topic } from "@/enums/Topic";

export type Story = {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly summary: string;
  readonly source: string;
  readonly topic: Topic;
  readonly publishedAt: string;
};
