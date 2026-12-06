import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * declined: the card was declined (the payer can try again); failed: the payment failed; expired:
 * the payment link expired.
 */
export const Reason = {
  Declined: "declined",
  Failed: "failed",
  Expired: "expired",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
