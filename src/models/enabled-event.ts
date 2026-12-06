import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnabledEvent = {
  U002A: "*",
  OfferCreated: "offer.created",
  OfferPaymentSucceeded: "offer.payment_succeeded",
  OfferPaymentFailed: "offer.payment_failed",
  OfferStarted: "offer.started",
  OfferPaused: "offer.paused",
  OfferResumed: "offer.resumed",
  OfferEnded: "offer.ended",
  OfferDeleted: "offer.deleted",
  OfferDisabled: "offer.disabled",
  OfferEnabled: "offer.enabled",
  EventPublished: "event.published",
  EventUpdated: "event.updated",
  EventRescheduled: "event.rescheduled",
  EventCancelled: "event.cancelled",
  EventDeleted: "event.deleted",
  EventEnded: "event.ended",
  BalanceToppedUp: "balance.topped_up",
  BalanceLow: "balance.low",
  InvoiceCreated: "invoice.created",
  TermsVersionIssued: "terms.version_issued",
} as const;
export type EnabledEvent = (typeof EnabledEvent)[keyof typeof EnabledEvent] | (string & {});

export const enabledEventSchema: EnumSchema<EnabledEvent> = s.enumOf<EnabledEvent>(EnabledEvent);
