A paper is as good as its sources. A few good ones for each topic are better than many.

## A good source

- **Is about what is new.** For the "Just out" topics, look for release news rather than opinion.
- **Has its own stories.** A site that repeats others adds nothing.
- **Publishes regularly**, but not hundreds of stories a day.
- **Has a public feed** without a key or an account.
- **Allows it.** Read the terms: some publishers permit only personal or non-commercial use, or no ads next to their text. Sources under an open license, like Creative Commons, are the safest choice.

## Find the feed

Look for an RSS link at the bottom of the site, or search the page's source for `application/rss+xml`. Many sites answer at `/feed/` or `/rss`.

## Test it

1. Add it to `src/data/feeds.ts`, as [Add a source](https://github.com/barissalihbabacan/whats-out-today#add-a-source) explains.
2. Run `npm run dev` and watch the terminal. A feed that can't be read is reported there.
3. Open the topic, then a few stories. Are the titles clean? Is the summary worth reading, and do the terms allow showing it? If not, set `hasSummary` to `false`.
4. Are there stories from other sections? `section` keeps only the addresses that contain a certain text.

## Which one comes first

The first source of a topic leads its column and wins when two feeds have the same story. Put the one there that you trust most.
