import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expiresInSchema, type ExpiresIn } from "./expires-in.js";

export type WebhookEndpointsRollSecretRequest = {
  /**
   * How long the old secret keeps signing. Default `24h`. `now` stops it at once, for a secret that
   * may have leaked.
   */
  expiresIn?: ExpiresIn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsRollSecretRequestSchema: Schema<WebhookEndpointsRollSecretRequest> =
  s.object<WebhookEndpointsRollSecretRequest>(
    {
      expiresIn: s.optional(s.lazy(() => expiresInSchema)),
      _keysMap: {
        expiresIn: "expires_in",
      },
    },
    { additionalProperties: s.json() },
  );
