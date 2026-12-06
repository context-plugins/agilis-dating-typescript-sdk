import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithObjectAsOfferDataSchema,
  type DataWithObjectAsOfferData,
} from "./data-with-object-as-offer-data.js";
import {
  requestWithSourceAsSourceSchema,
  type RequestWithSourceAsSource,
} from "./request-with-source-as-source.js";

export type OfferEnabledRequest = {
  /**
   * Unique id of this webhook event (whevt_…). The same on every retry and resend: use it to ignore
   * duplicates.
   */
  id: string;
  /** @default "webhook_event" */
  object?: "webhook_event";
  /** @default "offer.enabled" */
  type?: "offer.enabled";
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
  data: DataWithObjectAsOfferData;
  request: RequestWithSourceAsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerEnabledRequestSchema: Schema<OfferEnabledRequest> = s.object<OfferEnabledRequest>(
  {
    id: s.string(),
    object: s.defaulted(s.literal("webhook_event"), "webhook_event"),
    type: s.defaulted(s.literal("offer.enabled"), "offer.enabled"),
    created: s.int(),
    livemode: s.boolean(),
    version: s.defaulted(s.literal(1), 1),
    test: s.optional(s.boolean()),
    data: dataWithObjectAsOfferDataSchema,
    request: requestWithSourceAsSourceSchema,
  },
  { additionalProperties: s.json() },
);
