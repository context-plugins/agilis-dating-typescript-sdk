import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventCurrenciesResponse = {
  currencies?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventCurrenciesResponseSchema: Schema<EventCurrenciesResponse> =
  s.object<EventCurrenciesResponse>(
    {
      currencies: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
