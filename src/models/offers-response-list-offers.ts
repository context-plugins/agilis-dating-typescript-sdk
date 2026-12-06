import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerSchema, type Offer } from "./offer.js";
import { pageSchema, type Page } from "./page.js";

export type OffersResponseListOffers = {
  data?: Offer[];
  /**
   * Where a list response is in the whole list: the page size, how many items this page has, and
   * the cursor for the next page.
   */
  pagination?: Page;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offersResponseListOffersSchema: Schema<OffersResponseListOffers> =
  s.object<OffersResponseListOffers>(
    {
      data: s.optional(s.array(s.lazy(() => offerSchema))),
      pagination: s.optional(s.lazy(() => pageSchema)),
    },
    { additionalProperties: s.json() },
  );
