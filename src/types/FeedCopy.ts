/** The last good answer of a feed, kept on disk between runs. */
export type FeedCopy = {
  readonly url: string;
  readonly xml: string;
  readonly fetchedAt: string;
  readonly etag: string;
  readonly lastModified: string;
};
