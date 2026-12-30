import type { ReactNode } from "react";

export type NoticeProps = {
  readonly message: string;
  readonly children?: ReactNode;
};
