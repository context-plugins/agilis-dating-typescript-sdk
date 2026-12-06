import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OffersResponseDeleteOffer = {
  returnCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offersResponseDeleteOfferSchema: Schema<OffersResponseDeleteOffer> =
  s.object<OffersResponseDeleteOffer>(
    {
      returnCode: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        returnCode: "return_code",
      },
    },
    { additionalProperties: s.json() },
  );
