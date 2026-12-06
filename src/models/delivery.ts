import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Delivery = {
  endpointId?: string;
  status?: string;
  attempts?: number;
  lastHttpStatus?: number;
  /** Can be null. */
  lastError?: unknown;
  /** Can be null. */
  nextAttemptAt?: unknown;
  deliveredAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverySchema: Schema<Delivery> = s.object<Delivery>(
  {
    endpointId: s.optional(s.string()),
    status: s.optional(s.string()),
    attempts: s.optional(s.int()),
    lastHttpStatus: s.optional(s.int()),
    lastError: s.optional(s.unknown()),
    nextAttemptAt: s.optional(s.unknown()),
    deliveredAt: s.optional(s.string()),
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
