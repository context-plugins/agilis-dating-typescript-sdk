import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListWebhookEvents = {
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
export type TypeListWebhookEvents =
  | (typeof TypeListWebhookEvents)[keyof typeof TypeListWebhookEvents]
  | (string & {});

export const typeListWebhookEventsSchema: EnumSchema<TypeListWebhookEvents> =
  s.enumOf<TypeListWebhookEvents>(TypeListWebhookEvents);
