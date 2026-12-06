import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataOfferPaymentSucceededRequestSchema,
  type DataOfferPaymentSucceededRequest,
} from "./data-offer-payment-succeeded-request.js";
import {
  requestWithSourceAsSourceSchema,
  type RequestWithSourceAsSource,
} from "./request-with-source-as-source.js";

export type OfferPaymentSucceededRequest = {
  /**
   * Unique id of this webhook event (whevt_…). The same on every retry and resend: use it to ignore
   * duplicates.
   */
  id: string;
  /** @default "webhook_event" */
  object?: "webhook_event";
  /** @default "offer.payment_succeeded" */
  type?: "offer.payment_succeeded";
  /**
   * When the change happened, in Unix seconds. Events can arrive out of order: use this to order
   * them.
   */
  created: number;
  /** true for a LIVE endpoint, false for TEST. */
  livemode: boolean;
  /** Payload version. @default 1 */
  version?: 1;
  /** Present and true only on a message sent with Send test event. */
  test?: boolean;
  data: DataOfferPaymentSucceededRequest;
  request: RequestWithSourceAsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerPaymentSucceededRequestSchema: Schema<OfferPaymentSucceededRequest> =
  s.object<OfferPaymentSucceededRequest>(
    {
      id: s.string(),
      object: s.defaulted(s.literal("webhook_event"), "webhook_event"),
      type: s.defaulted(s.literal("offer.payment_succeeded"), "offer.payment_succeeded"),
      created: s.int(),
      livemode: s.boolean(),
      version: s.defaulted(s.literal(1), 1),
      test: s.optional(s.boolean()),
      data: dataOfferPaymentSucceededRequestSchema,
      request: requestWithSourceAsSourceSchema,
    },
    { additionalProperties: s.json() },
  );
