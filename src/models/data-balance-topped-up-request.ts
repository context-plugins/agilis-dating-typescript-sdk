import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataBalanceToppedUpRequest = {
  object: string | null;
  /** Added to your balance, promotional credit included. */
  amountAdded?: number;
  /** The part of amount_added that is promotional credit. */
  ofWhichPromoCredit?: number;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Your Organisation balance (everyone's balances added together) after the top-up. */
  balance?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataBalanceToppedUpRequestSchema: Schema<DataBalanceToppedUpRequest> =
  s.object<DataBalanceToppedUpRequest>(
    {
      object: s.nullable(s.string()),
      amountAdded: s.optional(s.float64()),
      ofWhichPromoCredit: s.optional(s.float64()),
      currency: s.optional(s.string()),
      balance: s.optional(s.float64()),
      _keysMap: {
        amountAdded: "amount_added",
        ofWhichPromoCredit: "of_which_promo_credit",
      },
    },
    { additionalProperties: s.json() },
  );
