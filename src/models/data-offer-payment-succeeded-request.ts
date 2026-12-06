import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";

export type DataOfferPaymentSucceededRequest = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** The amount paid. */
  amountPaid?: number | null;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOfferPaymentSucceededRequestSchema: Schema<DataOfferPaymentSucceededRequest> =
  s.object<DataOfferPaymentSucceededRequest>(
    {
      object: offerDataSchema,
      amountPaid: s.optionalNullable(s.float64()),
      currency: s.optional(s.string()),
      _keysMap: {
        amountPaid: "amount_paid",
      },
    },
    { additionalProperties: s.json() },
  );
