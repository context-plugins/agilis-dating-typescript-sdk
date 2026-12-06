import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type RequestWithSourceAsSource = {
  /**
   * What caused the change: your API key, the MCP server, the Ad Portal, Agilis, or the system (a
   * scheduled start or end).
   */
  source?: Source;
  /** The Idempotency-Key of the request that caused it, if any. */
  idempotencyKey?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestWithSourceAsSourceSchema: Schema<RequestWithSourceAsSource> =
  s.object<RequestWithSourceAsSource>(
    {
      source: s.optional(s.lazy(() => sourceSchema)),
      idempotencyKey: s.optionalNullable(s.string()),
      _keysMap: {
        idempotencyKey: "idempotency_key",
      },
    },
    { additionalProperties: s.json() },
  );
