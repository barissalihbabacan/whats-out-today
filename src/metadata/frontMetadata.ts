import type { Metadata } from "next";
import { frontDescription } from "@/data/frontDescription";
import { createShareMetadata } from "@/metadata/createShareMetadata";

export const frontMetadata: Metadata = {
  ...createShareMetadata(frontDescription),
  title: { absolute: frontDescription.title },
  description: frontDescription.description,
  alternates: { canonical: frontDescription.path },
};
