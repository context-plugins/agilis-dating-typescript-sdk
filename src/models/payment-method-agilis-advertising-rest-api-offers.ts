import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `E` = Stripe payment link by email; `B` = deduct from your own balance: the balance of the person
 * who owns the API key, in the offer's mode (TEST and LIVE balances are separate). The Organisation
 * balance in the Ad Portal is everyone's balances added together, not a shared wallet. For `E`, an
 * organisation registered in the UK is charged VAT at 20% on top, as a separate line on the Stripe
 * payment page. The offer's price and balance stay net of VAT.
 */
export const PaymentMethodAgilisAdvertisingRestApiOffers = {
  E: "E",
  B: "B",
} as const;
export type PaymentMethodAgilisAdvertisingRestApiOffers =
  | (typeof PaymentMethodAgilisAdvertisingRestApiOffers)[keyof typeof PaymentMethodAgilisAdvertisingRestApiOffers]
  | (string & {});

export const paymentMethodAgilisAdvertisingRestApiOffersSchema: EnumSchema<PaymentMethodAgilisAdvertisingRestApiOffers> =
  s.enumOf<PaymentMethodAgilisAdvertisingRestApiOffers>(PaymentMethodAgilisAdvertisingRestApiOffers);
