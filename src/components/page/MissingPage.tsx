import { SmallMasthead } from "@/components/masthead/SmallMasthead";
import { Notice } from "@/components/page/Notice";
import { Spacing } from "@/enums/Spacing";

export function MissingPage() {
  return (
    <div className={`min-h-dvh ${Spacing.Page}`}>
      <SmallMasthead />
      <main>
        <Notice message="This page is no longer in the paper. Stories stay here for about a week." />
      </main>
    </div>
  );
}
