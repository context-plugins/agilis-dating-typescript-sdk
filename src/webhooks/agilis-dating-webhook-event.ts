import * as s from "../core/validation/index.js";
import { readWebhookBody } from "../core/webhooks/webhook-event-parser.js";
import type { WebhookRequest } from "../core/webhooks/webhook-request.js";
import { balanceLowRequestSchema, type BalanceLowRequest } from "../models/balance-low-request.js";
import {
  balanceToppedUpRequestSchema,
  type BalanceToppedUpRequest,
} from "../models/balance-topped-up-request.js";
import {
  eventCancelledRequestSchema,
  type EventCancelledRequest,
} from "../models/event-cancelled-request.js";
import { eventDeletedRequestSchema, type EventDeletedRequest } from "../models/event-deleted-request.js";
import { eventEndedRequestSchema, type EventEndedRequest } from "../models/event-ended-request.js";
import {
  eventPublishedRequestSchema,
  type EventPublishedRequest,
} from "../models/event-published-request.js";
import {
  eventRescheduledRequestSchema,
  type EventRescheduledRequest,
} from "../models/event-rescheduled-request.js";
import { eventUpdatedRequestSchema, type EventUpdatedRequest } from "../models/event-updated-request.js";
import {
  invoiceCreatedRequestInternalSchema,
  type InvoiceCreatedRequest,
} from "../models/invoice-created-request.js";
import { offerCreatedRequestSchema, type OfferCreatedRequest } from "../models/offer-created-request.js";
import { offerDeletedRequestSchema, type OfferDeletedRequest } from "../models/offer-deleted-request.js";
import { offerDisabledRequestSchema, type OfferDisabledRequest } from "../models/offer-disabled-request.js";
import { offerEnabledRequestSchema, type OfferEnabledRequest } from "../models/offer-enabled-request.js";
import { offerEndedRequestSchema, type OfferEndedRequest } from "../models/offer-ended-request.js";
import { offerPausedRequestSchema, type OfferPausedRequest } from "../models/offer-paused-request.js";
import {
  offerPaymentFailedRequestSchema,
  type OfferPaymentFailedRequest,
} from "../models/offer-payment-failed-request.js";
import {
  offerPaymentSucceededRequestSchema,
  type OfferPaymentSucceededRequest,
} from "../models/offer-payment-succeeded-request.js";
import { offerResumedRequestSchema, type OfferResumedRequest } from "../models/offer-resumed-request.js";
import { offerStartedRequestSchema, type OfferStartedRequest } from "../models/offer-started-request.js";
import {
  termsVersionIssuedRequestInternalSchema,
  type TermsVersionIssuedRequest,
} from "../models/terms-version-issued-request.js";

type AgilisDatingEventPayload =
  | OfferCreatedRequest
  | OfferPaymentSucceededRequest
  | OfferPaymentFailedRequest
  | OfferStartedRequest
  | OfferPausedRequest
  | OfferResumedRequest
  | OfferEndedRequest
  | OfferDeletedRequest
  | OfferDisabledRequest
  | OfferEnabledRequest
  | EventPublishedRequest
  | EventUpdatedRequest
  | EventRescheduledRequest
  | EventCancelledRequest
  | EventDeletedRequest
  | EventEndedRequest
  | BalanceToppedUpRequest
  | BalanceLowRequest
  | InvoiceCreatedRequest
  | TermsVersionIssuedRequest
  | Record<string, unknown>;

const agilisDatingEventPayloadSchema = s.bestFit<AgilisDatingEventPayload>([
  offerCreatedRequestSchema,
  offerPaymentSucceededRequestSchema,
  offerPaymentFailedRequestSchema,
  offerStartedRequestSchema,
  offerPausedRequestSchema,
  offerResumedRequestSchema,
  offerEndedRequestSchema,
  offerDeletedRequestSchema,
  offerDisabledRequestSchema,
  offerEnabledRequestSchema,
  eventPublishedRequestSchema,
  eventUpdatedRequestSchema,
  eventRescheduledRequestSchema,
  eventCancelledRequestSchema,
  eventDeletedRequestSchema,
  eventEndedRequestSchema,
  balanceToppedUpRequestSchema,
  balanceLowRequestSchema,
  invoiceCreatedRequestInternalSchema,
  termsVersionIssuedRequestInternalSchema,
]);

export class AgilisDatingWebhookEvent<out P extends AgilisDatingEventPayload = AgilisDatingEventPayload> {
  readonly payload: P;

  constructor(payload: P) {
    this.payload = payload;
  }

  /**
   * An Offer was created: paid from your balance at once, or awaiting a card payment.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.created` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferCreatedRequest(): this is AgilisDatingWebhookEvent<OfferCreatedRequest> {
    return offerCreatedRequestSchema.matches(this.payload);
  }

  /**
   * The card payment for an Offer created with payment_method E completed.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.payment_succeeded` (or
   * `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx
   * within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferPaymentSucceededRequest(): this is AgilisDatingWebhookEvent<OfferPaymentSucceededRequest> {
    return offerPaymentSucceededRequestSchema.matches(this.payload);
  }

  /**
   * The card payment for an Offer was declined or failed, or its payment link expired. The Offer
   * stays Awaiting Payment.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.payment_failed` (or
   * `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx
   * within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferPaymentFailedRequest(): this is AgilisDatingWebhookEvent<OfferPaymentFailedRequest> {
    return offerPaymentFailedRequestSchema.matches(this.payload);
  }

  /**
   * An Offer became visible to members: at once, or at its scheduled start.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.started` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferStartedRequest(): this is AgilisDatingWebhookEvent<OfferStartedRequest> {
    return offerStartedRequestSchema.matches(this.payload);
  }

  /**
   * An Offer was paused, by your organisation or by Agilis.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.paused` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferPausedRequest(): this is AgilisDatingWebhookEvent<OfferPausedRequest> {
    return offerPausedRequestSchema.matches(this.payload);
  }

  /**
   * A paused Offer was resumed.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.resumed` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferResumedRequest(): this is AgilisDatingWebhookEvent<OfferResumedRequest> {
    return offerResumedRequestSchema.matches(this.payload);
  }

  /**
   * An Offer's time is up. Any unused time is credited to your balance.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.ended` (or `*`). Verify
   * the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10
   * seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferEndedRequest(): this is AgilisDatingWebhookEvent<OfferEndedRequest> {
    return offerEndedRequestSchema.matches(this.payload);
  }

  /**
   * An Offer was deleted. Any unused time is credited to your balance.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.deleted` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferDeletedRequest(): this is AgilisDatingWebhookEvent<OfferDeletedRequest> {
    return offerDeletedRequestSchema.matches(this.payload);
  }

  /**
   * Agilis took an Offer off members' feeds. Your Org Admins are told why by email.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.disabled` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferDisabledRequest(): this is AgilisDatingWebhookEvent<OfferDisabledRequest> {
    return offerDisabledRequestSchema.matches(this.payload);
  }

  /**
   * Agilis put a disabled Offer back on members' feeds.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `offer.enabled` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isOfferEnabledRequest(): this is AgilisDatingWebhookEvent<OfferEnabledRequest> {
    return offerEnabledRequestSchema.matches(this.payload);
  }

  /**
   * An Event was published.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.published` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventPublishedRequest(): this is AgilisDatingWebhookEvent<EventPublishedRequest> {
    return eventPublishedRequestSchema.matches(this.payload);
  }

  /**
   * An Event's details, image or crop changed.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.updated` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventUpdatedRequest(): this is AgilisDatingWebhookEvent<EventUpdatedRequest> {
    return eventUpdatedRequestSchema.matches(this.payload);
  }

  /**
   * An Event moved to new dates.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.rescheduled` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventRescheduledRequest(): this is AgilisDatingWebhookEvent<EventRescheduledRequest> {
    return eventRescheduledRequestSchema.matches(this.payload);
  }

  /**
   * An Event was cancelled.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.cancelled` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventCancelledRequest(): this is AgilisDatingWebhookEvent<EventCancelledRequest> {
    return eventCancelledRequestSchema.matches(this.payload);
  }

  /**
   * An Event was deleted.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.deleted` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventDeletedRequest(): this is AgilisDatingWebhookEvent<EventDeletedRequest> {
    return eventDeletedRequestSchema.matches(this.payload);
  }

  /**
   * An Event's end time passed.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `event.ended` (or `*`). Verify
   * the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10
   * seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isEventEndedRequest(): this is AgilisDatingWebhookEvent<EventEndedRequest> {
    return eventEndedRequestSchema.matches(this.payload);
  }

  /**
   * A top-up was credited to your balance.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `balance.topped_up` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isBalanceToppedUpRequest(): this is AgilisDatingWebhookEvent<BalanceToppedUpRequest> {
    return balanceToppedUpRequestSchema.matches(this.payload);
  }

  /**
   * Your Organisation balance (everyone's balances added together) fell below the low balance alert
   * amount an Org Admin set in Settings. Sent once until the balance is back at or above that
   * amount.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `balance.low` (or `*`). Verify
   * the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10
   * seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isBalanceLowRequest(): this is AgilisDatingWebhookEvent<BalanceLowRequest> {
    return balanceLowRequestSchema.matches(this.payload);
  }

  /**
   * An invoice was issued: for an Offer, an Event or a top-up.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `invoice.created` (or `*`).
   * Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within
   * 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isInvoiceCreatedRequest(): this is AgilisDatingWebhookEvent<InvoiceCreatedRequest> {
    return invoiceCreatedRequestInternalSchema.matches(this.payload);
  }

  /**
   * Agilis issued a new version of the Advertising Terms. An Org Admin must accept it before your
   * organisation can create Offers or publish Events again, through the API too.
   *
   * Sent as an HTTPS POST to each of your endpoints that listens for `terms.version_issued` (or
   * `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx
   * within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.
   */
  isTermsVersionIssuedRequest(): this is AgilisDatingWebhookEvent<TermsVersionIssuedRequest> {
    return termsVersionIssuedRequestInternalSchema.matches(this.payload);
  }
}

export function parseAgilisDatingWebhookEvent(request: WebhookRequest): AgilisDatingWebhookEvent {
  return new AgilisDatingWebhookEvent(agilisDatingEventPayloadSchema.decode(readWebhookBody(request)));
}
