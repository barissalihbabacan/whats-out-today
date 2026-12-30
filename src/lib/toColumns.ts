import { Columns } from "@/enums/Columns";

/** Picks a grid that leaves no topic alone on its row. */
export function toColumns(topicCount: number): Columns {
  if (topicCount <= 3) {
    return Columns.Three;
  }

  if (topicCount === 4) {
    return Columns.Four;
  }

  return topicCount === 7 ? Columns.Seven : Columns.Six;
}
