<img src="logo.svg" alt="Four printing dots: cyan, magenta, yellow and black" width="200">

# What's Out Today

**English** · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md)

Everything that came out today and this week, in one place. The site collects RSS feeds and lays them out like a newspaper, so you can see what is new without visiting every source.

> **Status:** published at [whats-out-today.pages.dev](https://whats-out-today.pages.dev). A new edition comes out every two hours.

## What it does

- Shows what came out **today** and **this week**, collected from RSS feeds.
- Covers two groups. **Just out:** film, TV, games, music, books and software. **In the news:** world, AI, technology, science, business, sports and culture.
- Opens every story on its own page, with the opening paragraphs where its publisher allows them, and a link to the full story at the source.
- Lets you follow the topics you care about, from a drawer at the side of the page.
- Has a light and a dark theme. It follows your system until you choose one; the new theme then spreads from the button as a circle (View Transitions API).
- Looks like a newspaper. The logo is the four ink dots of colour printing: cyan, magenta, yellow and black.

## Decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Accounts | None in the first version. Followed topics are kept in the browser. | No sign-in, no database, and your choices stay on your device. |
| Hosting | Cloudflare Pages, as a static site | Free for a site of this size, and server code can be added later. |
| Updates | The site is rebuilt on a schedule, every two hours to start | A small Cloudflare Worker starts each one, because GitHub's own schedule skips runs. About 360 builds a month on GitHub Actions, within the free minutes. |

## Run it

You need Node.js 22.18 or later.

```bash
npm install
npm run dev
```

`npm run dev` and `npm run build` first read every feed into `.edition/edition.json`; all pages are made from that one file. `npm run build` then writes the static site to `out/`. A feed that is down is logged; the build only fails when there is no story at all. `npm run check` runs the types, the lint rules, the tests and the build.

### Cache

- Every feed's last good answer is kept in `.edition/feeds/`. For 15 minutes it is used without asking the feed again.
- After that, the feed is asked only for what changed (`ETag` and `Last-Modified`).
- When a feed is down, its last copy is used. A feed with no copy yet is left out.
- To read everything anew, delete `.edition/feeds/`.
- On Cloudflare Pages, [`public/_headers`](public/_headers) lets browsers keep scripts, styles and fonts for a year; their names change when their content does.

## Add a source

Add the feed to [`src/data/feeds.ts`](src/data/feeds.ts) and give it a topic. `site` is the page the footer links to. Within a topic, the first source leads, and columns take one story from each source in turn. Set `hasSummary` to `false` when the feed's descriptions are not worth showing, or when the publisher's terms do not allow it; then only headlines and links appear. For a feed that mixes sections, `section` keeps only the addresses that contain it. `leaveOut` drops a series whose titles start with it. Set `license` for a source under an open license, like Creative Commons; its story pages then name the author and the license.

When two feeds list the same address, the story stays with the feed that comes first.

The site never copies a full article: a story page shows the opening paragraphs that the feed itself sends. When a feed sends long texts, at most half of one is shown, up to 1,500 characters. Many feeds send only a sentence or two. Story pages last as long as the story is in the paper, about a week.

## Ads and sponsors

There are three places for ads: under the top stories, between the two groups on the front page, and under every story. An empty place invites sponsors or stays hidden.

- **Run an ad:** add it to [`src/data/ads.ts`](src/data/ads.ts). It is shown as text, marked as an advertisement, and its link gets UTM parameters so that the sponsor can see the visits. Links to news sources get none.
- **Sponsor form:** `/sponsor` sends to [`functions/api/sponsor.ts`](functions/api/sponsor.ts), a Cloudflare Pages Function. It keeps messages for a year in a KV namespace bound as `SPONSOR_REQUESTS`. `npm run dev` has no functions, so there the form reports that it could not send. To try it, run `npm run build` and then `npm run preview`.
- **Ad networks:** their scripts usually set cookies. Before adding one, ask readers for consent and change the footer, which says that there is no tracking.
- **Sources:** some publishers allow their feeds for non-commercial use only. Check the terms of every source before the site carries ads.

## Publish

[`publish.yml`](.github/workflows/publish.yml) builds the site on GitHub Actions and uploads it to Cloudflare Pages: every two hours, and after every push to `main`. It does nothing until these steps are done, once:

1. Create the project and the place for sponsor messages:

```bash
npx wrangler login
npx wrangler pages project create whats-out-today --production-branch main
npx wrangler kv namespace create SPONSOR_REQUESTS
```

2. In the Cloudflare dashboard, open the Pages project, then its settings, and bind the KV namespace as `SPONSOR_REQUESTS`.
3. Create an API token with one permission: Account, Cloudflare Pages, Edit.
4. Give GitHub the account ID and the token (each command asks for the value), then publish:

```bash
gh variable set CLOUDFLARE_ACCOUNT_ID
gh secret set CLOUDFLARE_API_TOKEN
gh workflow run publish.yml
```

5. Start the clock. Create a fine-grained GitHub token for this repository only, with one permission: Actions, Read and write. Then put the Worker in [`scheduler/`](scheduler/wrangler.jsonc) on your account and give it the token (the second command asks for it). It starts `publish.yml` every two hours:

```bash
npx wrangler deploy -c scheduler/wrangler.jsonc
npx wrangler secret put GITHUB_TOKEN -c scheduler/wrangler.jsonc
```

Its runs and errors are in the Cloudflare dashboard, on the Worker's own page. When the token expires, run the second command again with a new one. In your own copy, change `src/lib/repositoryUrl.ts` first.

If the address is not `whats-out-today.pages.dev`, or when the site gets its own domain, set it with `gh variable set SITE_URL`, without a slash at the end. Links for sharing and search engines are made from it.

## Search and sharing

- Every page has its own title, description and share data (Open Graph and X). WhatsApp, X and others show [`public/share.png`](public/share.png), 1200 × 630.
- `robots.txt`, `sitemap.xml`, the web manifest and the icons are made during the build.
- Search engines list the front page and the sponsor page. Story pages can be shared but are marked `noindex`: their text belongs to the publishers, and they are gone after a week.

## Security

- **Feed text:** markup is removed and React writes the rest as plain text. Only `http` and `https` links are accepted.
- **Content policy:** [`scripts/protectPages.ts`](scripts/protectPages.ts) gives every page a Content-Security-Policy with the hashes of its own scripts. The browser blocks every other script, so cross-site scripting (XSS) finds nothing to run. A script from outside, an ad network's for example, has to be added to [`createContentPolicy.ts`](src/lib/createContentPolicy.ts).
- **Headers:** [`public/_headers`](public/_headers) forces HTTPS, forbids showing the site inside other sites and turns off the camera, microphone and location.
- **Sponsor form:** only accepts messages sent from the site itself, up to a fixed size, and has a trap field for bots.
- To see the built site with its policies and headers, run `npm run build` and then `npm run preview`.

## Stack

Everything is TypeScript, the configuration files included; the repository has no JavaScript file. We always use the latest stable versions.

| Package | Version (30 December 2026) |
| --- | --- |
| React, React DOM | 19.3.1 |
| Next.js (App Router) | 16.5.3 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 6.0.3 |
| ESLint | 10.17.0 |

**Configuration:** `eslint.config.ts` is loaded with `jiti`. Tailwind CSS runs through `@tailwindcss/turbopack`, set in `next.config.ts`, so there is no PostCSS configuration.

**Install scripts:** npm 12 blocks them and warns. `esbuild` and `fsevents` work without theirs, so `allowScripts` in `package.json` turns both off.

**Why not TypeScript 7:** 7.1.2 is out, but `typescript-eslint`, which enforces the `any` ban, only supports versions below 6.1. We upgrade once it does.

**ESLint:** version 9 is no longer supported and warns on install, so we use 10. Three plugins that Next.js relies on have not declared ESLint 10 support yet. Until they do, `package.json` needs:

```json
"overrides": {
  "eslint-plugin-import": { "eslint": "$eslint" },
  "eslint-plugin-jsx-a11y": { "eslint": "$eslint" },
  "eslint-plugin-react": { "eslint": "$eslint" }
}
```

## Code rules

### 1. No `any`

- No explicit `any`, `as any` or `any[]`.
- An `any` from outside must not spread either: take results such as `JSON.parse` as `unknown`, then validate and narrow them.
- Do not bypass the rule with `eslint-disable`, `@ts-ignore`, `@ts-expect-error` or `@ts-nocheck`.

### 2. Warnings are errors

- TypeScript runs in `strict` mode.
- ESLint runs with `--max-warnings 0`; a single warning fails the check.
- `npm install` finishes without warnings too; no deprecated packages.
- Nothing is merged with a warning or an error.

### 3. One definition per file

- Each file defines one component, enum, type, function or constant.
- A component's props type lives in its own file.
- The file is named after its definition: `Button.tsx`, `ButtonProps.ts`, `Color.ts`. Names set by Next.js (`layout.tsx`, `page.tsx`) are the exception.

### 4. Layout files only use components

- No component is defined in `layout.tsx` or `page.tsx`. The only definition is the default export that Next.js requires.
- These files import components and place them.
- `metadata` lives in its own file and is re-exported.

### 5. Components live in their own `.tsx` files

- Every component has its own file under `src/components/`.

### 6. Design values come from enums

- Colours, typography, spacing, roundness and gaps are imported from the enums in `src/enums/`.
- Components never contain classes such as `bg-…`, `p-…`, `rounded-…` or `gap-…`, hex colours, pixel values or `style`.
- An enum value is the full Tailwind class name. Tailwind scans the source text, so names built from parts, like `` `gap-${n}` ``, do not work.
- The actual colours are defined in the `@theme` block of `globals.css`.

### 7. No `max-width`

- Pages fill the screen width; `max-w-*` and `container` are not used. Columns keep the lines short on wide screens.

## Folder structure

```text
.github/        issue and pull request forms, automatic checks and publishing
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   one component per .tsx file
  data/         the feeds and the topics
  enums/        Color, Typography, Spacing, Radius, Gap and other fixed values
  hooks/        the reader's clock and followed topics
  lib/          reading feeds and laying out the page
  metadata/     page titles and descriptions
  types/        props types and other types
public/         share image, icons, cache and security headers
scripts/        writes the edition file and the content policies
functions/      receives the sponsor form on Cloudflare Pages
scheduler/      the Cloudflare Worker that starts publishing every two hours
tests/          unit tests and their sample feeds
wiki/           the pages of the wiki
```

## Example

A short example of the rules, not the site's own files:

`src/enums/Color.ts`

```ts
export enum Color {
  Accent = "bg-accent",
  OnAccent = "text-on-accent",
}
```

`src/types/ButtonProps.ts`

```ts
export type ButtonProps = {
  readonly label: string;
};
```

`src/components/button/Button.tsx`

```tsx
import { Color } from "@/enums/Color";
import { Radius } from "@/enums/Radius";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { ButtonProps } from "@/types/ButtonProps";

export function Button({ label }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${Color.Accent} ${Color.OnAccent} ${Typography.Label} ${Radius.Medium} ${Spacing.Medium}`}
    >
      {label}
    </button>
  );
}
```

`src/app/page.tsx`

```tsx
import { Button } from "@/components/button/Button";

export default function Page() {
  return <Button label="Today" />;
}
```

`src/app/layout.tsx`

```tsx
import "./globals.css";

import type { RootLayoutProps } from "@/types/RootLayoutProps";

export { rootMetadata as metadata } from "@/metadata/rootMetadata";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## How the rules are checked

`npm run check` runs all of these:

| Rule | Check |
| --- | --- |
| TypeScript only | ESLint `no-restricted-syntax`: any `.js`, `.jsx`, `.mjs` or `.cjs` file is an error |
| No `any` | `typescript-eslint` `strictTypeChecked` (`no-explicit-any` and `no-unsafe-*`), `noInlineConfig` |
| Warnings are errors | `eslint --max-warnings 0`, `tsc --noEmit` and `next build` |
| One definition per file, no components in layouts | ESLint `no-restricted-syntax` |
| Design values from enums | ESLint `no-restricted-syntax` (design classes in `className`, and `style`) |
| No `max-width` | ESLint `no-restricted-syntax` |
| File names and folders | Code review |

## Contributing

Sources, fixes and ideas are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how, and the [code of conduct](CODE_OF_CONDUCT.md) applies everywhere in the project. Report security problems privately, as [SECURITY.md](SECURITY.md) describes.

## License

The code is under the [MIT License](LICENSE). Headlines, summaries and pictures in the feeds belong to their publishers; the license does not cover them.
