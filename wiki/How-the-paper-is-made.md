The site has no server and no database. Every page is made in advance, from one file, and then only served.

## 1. The feeds are read

`npm run edition` goes through `src/data/feeds.ts` and asks every feed for news. A copy that is younger than 15 minutes is used as it is. An older one is renewed only if the feed has changed. When a feed does not answer, its last copy is used.

## 2. The stories are cleaned

- Markup is removed, and what is left is treated as plain text.
- Only links that start with `http` or `https` are kept.
- A story that appears in two feeds stays with the one listed first.
- Stories older than a week are left out.

The result is written to `.edition/edition.json`.

## 3. The page is laid out

Next.js turns that file into pages: the front page, one page for each story and the sponsor page. In a column, the sources take turns, so that a busy one does not push out the others.

"Today" is the last 24 hours, so that the page is not empty after midnight. "This week" is today and the six days before it. Both depend on the reader's own clock and time zone. So the front page holds the whole week, and the browser chooses.

## 4. The pages are protected

After the build, every page gets a content policy that lists its own scripts. The browser refuses to run anything else.

## 5. The site is published

Every two hours a small Cloudflare Worker, the one in `scheduler/`, tells GitHub Actions to do all of this again. The result is uploaded to Cloudflare Pages.

## What stays on the reader's device

The topics they follow, the theme, and the period they chose last. Nothing is sent anywhere.
