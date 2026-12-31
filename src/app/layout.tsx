import "./globals.css";

import { ThemeScript } from "@/components/controls/ThemeScript";
import { Color } from "@/enums/Color";
import { Typography } from "@/enums/Typography";
import type { RootLayoutProps } from "@/types/RootLayoutProps";

export { rootMetadata as metadata } from "@/metadata/rootMetadata";
export { rootViewport as viewport } from "@/metadata/rootViewport";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${Color.Page} ${Typography.Page}`}>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
