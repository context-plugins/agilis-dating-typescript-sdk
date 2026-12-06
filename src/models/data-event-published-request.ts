import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDataSchema, type EventData } from "./event-data.js";

export type DataEventPublishedRequest = {
  /** The Event, in the same shape as an item of GET /events. */
  object: EventData;
  /** The listing fee taken from your balance (0 for a TEST event). */
  amountCharged?: number;
  /** ISO 4217 code of the amounts, your billing currency. Example: GBP */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataEventPublishedRequestSchema: Schema<DataEventPublishedRequest> =
  s.object<DataEventPublishedRequest>(
    {
      object: eventDataSchema,
      amountCharged: s.optional(s.float64()),
      currency: s.optional(s.string()),
      _keysMap: {
        amountCharged: "amount_charged",
      },
    },
    { additionalProperties: s.json() },
  );
