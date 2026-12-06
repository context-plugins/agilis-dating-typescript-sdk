import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataBalanceLowRequest = {
  object: string | null;
  /** Your Organisation balance (everyone's balances added together) now. */
  balance?: number;
  /** The alert amount set in Settings. */
  alertAmount?: number;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataBalanceLowRequestSchema: Schema<DataBalanceLowRequest> = s.object<DataBalanceLowRequest>(
  {
    object: s.nullable(s.string()),
    balance: s.optional(s.float64()),
    alertAmount: s.optional(s.float64()),
    currency: s.optional(s.string()),
    _keysMap: {
      alertAmount: "alert_amount",
    },
  },
  { additionalProperties: s.json() },
);
