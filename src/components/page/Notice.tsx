import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { NoticeProps } from "@/types/NoticeProps";

export function Notice({ message }: NoticeProps) {
  return <p className={`${Typography.Second} ${Spacing.Notice}`}>{message}</p>;
}
