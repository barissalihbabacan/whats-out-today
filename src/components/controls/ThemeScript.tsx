"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { themeScript } from "@/lib/themeScript";

export function ThemeScript() {
  const isInserted = useRef(false);

  useServerInsertedHTML(() => {
    if (isInserted.current) {
      return null;
    }

    isInserted.current = true;

    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });

  return null;
}
