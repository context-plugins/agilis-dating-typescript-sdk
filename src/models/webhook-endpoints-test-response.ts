import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySchema, type Delivery } from "./delivery.js";

export type WebhookEndpointsTestResponse = {
  returnCode?: string;
  webhookEventId?: string;
  type?: string;
  test?: boolean;
  delivery?: Delivery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsTestResponseSchema: Schema<WebhookEndpointsTestResponse> =
  s.object<WebhookEndpointsTestResponse>(
    {
      returnCode: s.optional(s.string()),
      webhookEventId: s.optional(s.string()),
      type: s.optional(s.string()),
      test: s.optional(s.boolean()),
      delivery: s.optional(s.lazy(() => deliverySchema)),
      _keysMap: {
        returnCode: "return_code",
        webhookEventId: "webhook_event_id",
      },
    },
    { additionalProperties: s.json() },
  );
