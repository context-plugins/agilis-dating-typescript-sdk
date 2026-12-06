import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";
import { reasonSchema, type Reason } from "./reason.js";

export type DataOfferPaymentFailedRequest = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /**
   * declined: the card was declined (the payer can try again); failed: the payment failed; expired:
   * the payment link expired.
   */
  reason?: Reason;
  /** The amount that was due. */
  amountDue?: number | null;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOfferPaymentFailedRequestSchema: Schema<DataOfferPaymentFailedRequest> =
  s.object<DataOfferPaymentFailedRequest>(
    {
      object: offerDataSchema,
      reason: s.optional(s.lazy(() => reasonSchema)),
      amountDue: s.optionalNullable(s.float64()),
      currency: s.optional(s.string()),
      _keysMap: {
        amountDue: "amount_due",
      },
    },
    { additionalProperties: s.json() },
  );
