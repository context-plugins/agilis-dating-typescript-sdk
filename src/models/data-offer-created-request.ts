import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";
import {
  paymentMethodAgilisAdvertisingRestApiWebhooksSchema,
  type PaymentMethodAgilisAdvertisingRestApiWebhooks,
} from "./payment-method-agilis-advertising-rest-api-webhooks.js";

export type DataOfferCreatedRequest = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** B: paid from your balance. E: awaiting payment by Stripe link. */
  paymentMethod?: PaymentMethodAgilisAdvertisingRestApiWebhooks;
  /** What was deducted from your balance (payment_method B only). */
  amountCharged?: number;
  /** What the payment link asks for, before any VAT (payment_method E only). */
  amountDue?: number;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOfferCreatedRequestSchema: Schema<DataOfferCreatedRequest> =
  s.object<DataOfferCreatedRequest>(
    {
      object: offerDataSchema,
      paymentMethod: s.optional(s.lazy(() => paymentMethodAgilisAdvertisingRestApiWebhooksSchema)),
      amountCharged: s.optional(s.float64()),
      amountDue: s.optional(s.float64()),
      currency: s.optional(s.string()),
      _keysMap: {
        paymentMethod: "payment_method",
        amountCharged: "amount_charged",
        amountDue: "amount_due",
      },
    },
    { additionalProperties: s.json() },
  );
