import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type WebhookEndpointsTestRequest = {
  /** The event type to send. Default `offer.created`. */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsTestRequestSchema: Schema<WebhookEndpointsTestRequest> =
  s.object<WebhookEndpointsTestRequest>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
    },
    { additionalProperties: s.json() },
  );
