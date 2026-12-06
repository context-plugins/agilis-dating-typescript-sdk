import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Request = {
  source?: string;
  /** Can be null. */
  idempotencyKey?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestSchema: Schema<Request> = s.object<Request>(
  {
    source: s.optional(s.string()),
    idempotencyKey: s.optional(s.unknown()),
    _keysMap: {
      idempotencyKey: "idempotency_key",
    },
  },
  { additionalProperties: s.json() },
);
