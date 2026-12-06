import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `B` — pay from your balance. Payment by Stripe link is not available for events. */
export const PaymentMethod = {
  B: "B",
} as const;
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod] | (string & {});

export const paymentMethodSchema: EnumSchema<PaymentMethod> = s.enumOf<PaymentMethod>(PaymentMethod);
