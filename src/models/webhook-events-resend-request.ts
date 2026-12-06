import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEventsResendRequest = {
  /**
   * Send to this endpoint only, including one the event did not go to at first. Omit to send to
   * every endpoint it went to.
   */
  endpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventsResendRequestSchema: Schema<WebhookEventsResendRequest> =
  s.object<WebhookEventsResendRequest>(
    {
      endpointId: s.optional(s.string()),
      _keysMap: {
        endpointId: "endpoint_id",
      },
    },
    { additionalProperties: s.json() },
  );
