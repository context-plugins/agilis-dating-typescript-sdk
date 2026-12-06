import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEndpointsRollSecretResponse = {
  returnCode?: string;
  id?: string;
  url?: string;
  description?: string;
  enabledEvents?: string[];
  status?: string;
  livemode?: boolean;
  created?: string;
  lastSuccessAt?: string;
  /** Can be null. */
  failingSince?: unknown;
  /** Can be null. */
  disabledBy?: unknown;
  /** Can be null. */
  disabledReason?: unknown;
  previousSecretExpiresAt?: string;
  secret?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsRollSecretResponseSchema: Schema<WebhookEndpointsRollSecretResponse> =
  s.object<WebhookEndpointsRollSecretResponse>(
    {
      returnCode: s.optional(s.string()),
      id: s.optional(s.string()),
      url: s.optional(s.string()),
      description: s.optional(s.string()),
      enabledEvents: s.optional(s.array(s.string())),
      status: s.optional(s.string()),
      livemode: s.optional(s.boolean()),
      created: s.optional(s.string()),
      lastSuccessAt: s.optional(s.string()),
      failingSince: s.optional(s.unknown()),
      disabledBy: s.optional(s.unknown()),
      disabledReason: s.optional(s.unknown()),
      previousSecretExpiresAt: s.optional(s.string()),
      secret: s.optional(s.string()),
      _keysMap: {
        returnCode: "return_code",
        enabledEvents: "enabled_events",
        lastSuccessAt: "last_success_at",
        failingSince: "failing_since",
        disabledBy: "disabled_by",
        disabledReason: "disabled_reason",
        previousSecretExpiresAt: "previous_secret_expires_at",
      },
    },
    { additionalProperties: s.json() },
  );
