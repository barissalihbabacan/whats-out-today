import { FrontPage } from "@/components/page/FrontPage";
import { readEdition } from "@/lib/readEdition";
import { toHeadline } from "@/lib/toHeadline";

export default async function Page() {
  const { builtAt, stories } = await readEdition();

  return <FrontPage headlines={{ builtAt, stories: stories.map(toHeadline) }} />;
}
