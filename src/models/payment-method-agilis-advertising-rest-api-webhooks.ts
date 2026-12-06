import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** B: paid from your balance. E: awaiting payment by Stripe link. */
export const PaymentMethodAgilisAdvertisingRestApiWebhooks = {
  B: "B",
  E: "E",
} as const;
export type PaymentMethodAgilisAdvertisingRestApiWebhooks =
  | (typeof PaymentMethodAgilisAdvertisingRestApiWebhooks)[keyof typeof PaymentMethodAgilisAdvertisingRestApiWebhooks]
  | (string & {});

export const paymentMethodAgilisAdvertisingRestApiWebhooksSchema: EnumSchema<PaymentMethodAgilisAdvertisingRestApiWebhooks> =
  s.enumOf<PaymentMethodAgilisAdvertisingRestApiWebhooks>(PaymentMethodAgilisAdvertisingRestApiWebhooks);
