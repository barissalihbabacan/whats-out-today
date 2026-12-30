import type { Period } from "@/enums/Period";
import type { TopicInfo } from "@/types/TopicInfo";

export type QuietTopicsProps = {
  readonly topics: readonly TopicInfo[];
  readonly period: Period;
  readonly onShowWeek: () => void;
};
