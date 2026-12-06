import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { imageSchema, type Image } from "./image.js";

export type EventsPreviewResponse = {
  returnCode?: string;
  /** An Offer category, or an Event category. */
  category?: Category;
  listingFee?: number;
  currency?: string;
  balance?: number;
  balanceAfter?: number;
  balanceSufficient?: boolean;
  livePublishingOpen?: boolean;
  priceGbp?: number;
  image?: Image;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsPreviewResponseSchema: Schema<EventsPreviewResponse> = s.object<EventsPreviewResponse>(
  {
    returnCode: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySchema)),
    listingFee: s.optional(s.int()),
    currency: s.optional(s.string()),
    balance: s.optional(s.float64()),
    balanceAfter: s.optional(s.float64()),
    balanceSufficient: s.optional(s.boolean()),
    livePublishingOpen: s.optional(s.boolean()),
    priceGbp: s.optional(s.int()),
    image: s.optional(s.lazy(() => imageSchema)),
    _keysMap: {
      returnCode: "return_code",
      listingFee: "listing_fee",
      balanceAfter: "balance_after",
      balanceSufficient: "balance_sufficient",
      livePublishingOpen: "live_publishing_open",
      priceGbp: "price_gbp",
    },
  },
  { additionalProperties: s.json() },
);
