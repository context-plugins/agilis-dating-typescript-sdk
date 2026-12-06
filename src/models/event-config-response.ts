import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageAgilisAdvertisingRestApiReferenceSchema,
  type ImageAgilisAdvertisingRestApiReference,
} from "./image-agilis-advertising-rest-api-reference.js";

export type EventConfigResponse = {
  listingFee?: number;
  currency?: string;
  exchangeRatePerGbp?: number;
  /** Can be null. */
  exchangeRateDate?: unknown;
  environment?: string;
  balance?: number;
  organisationBalance?: number;
  livePublishingOpen?: boolean;
  currencies?: string[];
  image?: ImageAgilisAdvertisingRestApiReference;
  maxYearsAhead?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventConfigResponseSchema: Schema<EventConfigResponse> = s.object<EventConfigResponse>(
  {
    listingFee: s.optional(s.int()),
    currency: s.optional(s.string()),
    exchangeRatePerGbp: s.optional(s.int()),
    exchangeRateDate: s.optional(s.unknown()),
    environment: s.optional(s.string()),
    balance: s.optional(s.float64()),
    organisationBalance: s.optional(s.float64()),
    livePublishingOpen: s.optional(s.boolean()),
    currencies: s.optional(s.array(s.string())),
    image: s.optional(s.lazy(() => imageAgilisAdvertisingRestApiReferenceSchema)),
    maxYearsAhead: s.optional(s.int()),
    _keysMap: {
      listingFee: "listing_fee",
      exchangeRatePerGbp: "exchange_rate_per_gbp",
      exchangeRateDate: "exchange_rate_date",
      organisationBalance: "organisation_balance",
      livePublishingOpen: "live_publishing_open",
      maxYearsAhead: "max_years_ahead",
    },
  },
  { additionalProperties: s.json() },
);
