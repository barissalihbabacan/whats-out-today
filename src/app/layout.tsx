import "./globals.css";

import { Color } from "@/enums/Color";
import { Typography } from "@/enums/Typography";
import type { RootLayoutProps } from "@/types/RootLayoutProps";

export { rootMetadata as metadata } from "@/metadata/rootMetadata";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${Color.Page} ${Typography.Page}`}>{children}</body>
    </html>
  );
}
