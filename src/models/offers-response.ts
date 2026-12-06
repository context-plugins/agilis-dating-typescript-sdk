import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OffersResponse = {
  returnCode?: string;
  offerId?: number;
  status?: string;
  paymentUrl?: string;
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offersResponseSchema: Schema<OffersResponse> = s.object<OffersResponse>(
  {
    returnCode: s.optional(s.string()),
    offerId: s.optional(s.int()),
    status: s.optional(s.string()),
    paymentUrl: s.optional(s.string()),
    currency: s.optional(s.string()),
    _keysMap: {
      returnCode: "return_code",
      offerId: "offer_id",
      paymentUrl: "payment_url",
    },
  },
  { additionalProperties: s.json() },
);
