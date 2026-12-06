import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySchema, type Delivery } from "./delivery.js";

export type WebhookEventsResendResponse = {
  returnCode?: string;
  webhookEventId?: string;
  deliveries?: Delivery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventsResendResponseSchema: Schema<WebhookEventsResendResponse> =
  s.object<WebhookEventsResendResponse>(
    {
      returnCode: s.optional(s.string()),
      webhookEventId: s.optional(s.string()),
      deliveries: s.optional(s.array(s.lazy(() => deliverySchema))),
      _keysMap: {
        returnCode: "return_code",
        webhookEventId: "webhook_event_id",
      },
    },
    { additionalProperties: s.json() },
  );
