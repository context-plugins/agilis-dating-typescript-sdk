import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEndpointsResponseDeleteWebhookEndpoint = {
  returnCode?: string;
  id?: string;
  deleted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsResponseDeleteWebhookEndpointSchema: Schema<WebhookEndpointsResponseDeleteWebhookEndpoint> =
  s.object<WebhookEndpointsResponseDeleteWebhookEndpoint>(
    {
      returnCode: s.optional(s.string()),
      id: s.optional(s.string()),
      deleted: s.optional(s.boolean()),
      _keysMap: {
        returnCode: "return_code",
      },
    },
    { additionalProperties: s.json() },
  );
