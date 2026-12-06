import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Where a list response is in the whole list: the page size, how many items this page has, and the
 * cursor for the next page.
 */
export type Page = {
  /** The page size asked for (default 20, at most 100). */
  limit?: number;
  /** How many items this page has. */
  count?: number;
  /** Whether there is another page. */
  hasMore?: boolean;
  /** Pass as `cursor` to get the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageSchema: Schema<Page> = s.object<Page>(
  {
    limit: s.optional(s.int()),
    count: s.optional(s.int()),
    hasMore: s.optional(s.boolean()),
    nextCursor: s.optionalNullable(s.string()),
    _keysMap: {
      hasMore: "has_more",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
