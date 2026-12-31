import type { Metadata } from "next";
import { sponsorDescription } from "@/data/sponsorDescription";
import { createShareMetadata } from "@/metadata/createShareMetadata";

export const sponsorMetadata: Metadata = {
  ...createShareMetadata(sponsorDescription),
  title: sponsorDescription.title,
  description: sponsorDescription.description,
  alternates: { canonical: sponsorDescription.path },
};
