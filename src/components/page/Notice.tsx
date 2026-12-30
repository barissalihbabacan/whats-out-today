import { Gap } from "@/enums/Gap";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { NoticeProps } from "@/types/NoticeProps";

export function Notice({ message, children }: NoticeProps) {
  return (
    <div className={`flex flex-col items-start ${Gap.Wide} ${Spacing.Notice}`}>
      <p className={Typography.Second}>{message}</p>
      {children}
    </div>
  );
}
