import { SiteFooter } from "@/components/footer/SiteFooter";
import { SmallMasthead } from "@/components/masthead/SmallMasthead";
import { SponsorForm } from "@/components/sponsor/SponsorForm";
import { SponsorPlace } from "@/components/sponsor/SponsorPlace";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";

export function SponsorPage() {
  return (
    <div className={`flex min-h-dvh flex-col ${Spacing.Page}`}>
      <SmallMasthead />
      <main className={`grid grow content-start ${Columns.Lead} ${Gap.Wide} ${Spacing.Lead}`}>
        <div className={`flex flex-col ${Gap.Wide}`}>
          <h1 className={Typography.Lead}>Sponsor What&rsquo;s Out Today</h1>
          <p className={Typography.Deck}>
            Your ad runs as a short text in the style of the paper. It is always marked as an
            advertisement, and it does not track readers.
          </p>
          <SponsorForm />
        </div>
        <section aria-labelledby="places">
          <h2 id="places" className={`${Typography.Topic} ${Spacing.TopicTitle}`}>
            Where your ad can run
          </h2>
          <ul>
            <SponsorPlace name="Top of the front page" description="Right under the main stories of the day." />
            <SponsorPlace name="Middle of the front page" description="Between the new releases and the news." />
            <SponsorPlace name="Story pages" description="Under every story, above the end of the page." />
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
