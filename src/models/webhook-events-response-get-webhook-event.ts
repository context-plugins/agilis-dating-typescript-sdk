import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";
import { deliverySchema, type Delivery } from "./delivery.js";
import { requestSchema, type Request } from "./request.js";

export type WebhookEventsResponseGetWebhookEvent = {
  returnCode?: string;
  id?: string;
  type?: string;
  created?: number;
  livemode?: boolean;
  test?: boolean;
  data?: Data;
  request?: Request;
  deliveries?: Delivery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventsResponseGetWebhookEventSchema: Schema<WebhookEventsResponseGetWebhookEvent> =
  s.object<WebhookEventsResponseGetWebhookEvent>(
    {
      returnCode: s.optional(s.string()),
      id: s.optional(s.string()),
      type: s.optional(s.string()),
      created: s.optional(s.int()),
      livemode: s.optional(s.boolean()),
      test: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataSchema)),
      request: s.optional(s.lazy(() => requestSchema)),
      deliveries: s.optional(s.array(s.lazy(() => deliverySchema))),
      _keysMap: {
        returnCode: "return_code",
      },
    },
    { additionalProperties: s.json() },
  );
