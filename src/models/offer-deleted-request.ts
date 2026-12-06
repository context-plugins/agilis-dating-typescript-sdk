import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithUnusedTimeCreditedSchema,
  type DataWithUnusedTimeCredited,
} from "./data-with-unused-time-credited.js";
import {
  requestWithSourceAsSourceSchema,
  type RequestWithSourceAsSource,
} from "./request-with-source-as-source.js";

export type OfferDeletedRequest = {
  /**
   * Unique id of this webhook event (whevt_…). The same on every retry and resend: use it to ignore
   * duplicates.
   */
  id: string;
  /** @default "webhook_event" */
  object?: "webhook_event";
  /** @default "offer.deleted" */
  type?: "offer.deleted";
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
  data: DataWithUnusedTimeCredited;
  request: RequestWithSourceAsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerDeletedRequestSchema: Schema<OfferDeletedRequest> = s.object<OfferDeletedRequest>(
  {
    id: s.string(),
    object: s.defaulted(s.literal("webhook_event"), "webhook_event"),
    type: s.defaulted(s.literal("offer.deleted"), "offer.deleted"),
    created: s.int(),
    livemode: s.boolean(),
    version: s.defaulted(s.literal(1), 1),
    test: s.optional(s.boolean()),
    data: dataWithUnusedTimeCreditedSchema,
    request: requestWithSourceAsSourceSchema,
  },
  { additionalProperties: s.json() },
);
