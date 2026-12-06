import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliveryDatum = {
  endpointId?: string;
  status?: string;
  attempts?: number;
  lastHttpStatus?: number;
  /** Can be null. */
  lastError?: unknown;
  nextAttemptAt?: string;
  /** Can be null. */
  deliveredAt?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryDatumSchema: Schema<DeliveryDatum> = s.object<DeliveryDatum>(
  {
    endpointId: s.optional(s.string()),
    status: s.optional(s.string()),
    attempts: s.optional(s.int()),
    lastHttpStatus: s.optional(s.int()),
    lastError: s.optional(s.unknown()),
    nextAttemptAt: s.optional(s.string()),
    deliveredAt: s.optional(s.unknown()),
    _keysMap: {
      endpointId: "endpoint_id",
      lastHttpStatus: "last_http_status",
      lastError: "last_error",
      nextAttemptAt: "next_attempt_at",
      deliveredAt: "delivered_at",
    },
  },
  { additionalProperties: s.json() },
);
