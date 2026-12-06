import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BalanceTestFundsResponse = {
  returnCode?: string;
  /** What was added, in `currency`. */
  amountAdded?: number;
  /** Your organisation's billing currency. */
  currency?: string;
  /** Your own TEST balance after the addition. */
  balance?: number;
  /** Your organisation's TEST balance (everyone's balances added together) after the addition. */
  organisationBalance?: number;
  /** Always "Test funds added. Nothing was charged." */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const balanceTestFundsResponseSchema: Schema<BalanceTestFundsResponse> =
  s.object<BalanceTestFundsResponse>(
    {
      returnCode: s.optional(s.string()),
      amountAdded: s.optional(s.int()),
      currency: s.optional(s.string()),
      balance: s.optional(s.int()),
      organisationBalance: s.optional(s.int()),
      message: s.optional(s.string()),
      _keysMap: {
        returnCode: "return_code",
        amountAdded: "amount_added",
        organisationBalance: "organisation_balance",
      },
    },
    { additionalProperties: s.json() },
  );
