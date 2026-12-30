import { FrontPage } from "@/components/page/FrontPage";
import { loadEdition } from "@/lib/loadEdition";

export default async function Page() {
  return <FrontPage edition={await loadEdition()} />;
}
