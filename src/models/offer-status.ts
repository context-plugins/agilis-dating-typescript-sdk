import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OfferStatus = {
  AwaitingPayment: "awaiting_payment",
  Active: "active",
  Paused: "paused",
  Ended: "ended",
} as const;
export type OfferStatus = (typeof OfferStatus)[keyof typeof OfferStatus] | (string & {});

export const offerStatusSchema: EnumSchema<OfferStatus> = s.enumOf<OfferStatus>(OfferStatus);
