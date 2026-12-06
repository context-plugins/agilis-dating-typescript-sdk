import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";

export type DataWithUnusedTimeCredited = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** Credited to your balance for time the Offer did not run (0 if none). */
  unusedTimeCredited?: number;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataWithUnusedTimeCreditedSchema: Schema<DataWithUnusedTimeCredited> =
  s.object<DataWithUnusedTimeCredited>(
    {
      object: offerDataSchema,
      unusedTimeCredited: s.optional(s.float64()),
      currency: s.optional(s.string()),
      _keysMap: {
        unusedTimeCredited: "unused_time_credited",
      },
    },
    { additionalProperties: s.json() },
  );
