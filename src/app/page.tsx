import { FrontPage } from "@/components/page/FrontPage";
import { SiteData } from "@/components/page/SiteData";
import { readEdition } from "@/lib/readEdition";
import { toHeadline } from "@/lib/toHeadline";

export { frontMetadata as metadata } from "@/metadata/frontMetadata";

export default async function Page() {
  const { builtAt, stories } = await readEdition();

  return (
    <>
      <SiteData />
      <FrontPage headlines={{ builtAt, stories: stories.map(toHeadline) }} />
    </>
  );
}
