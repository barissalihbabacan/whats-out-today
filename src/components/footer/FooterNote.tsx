import { Gap } from "@/enums/Gap";
import { Typography } from "@/enums/Typography";
import type { FooterNoteProps } from "@/types/FooterNoteProps";

export function FooterNote({ title, children }: FooterNoteProps) {
  return (
    <section className={`flex flex-col items-start ${Gap.Small}`}>
      <h2 className={Typography.Topic}>{title}</h2>
      {children}
    </section>
  );
}
