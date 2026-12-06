import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type EventsResponse = {
  returnCode?: string;
  eventId?: number;
  status?: string;
  /** Can be null. */
  paymentUrl?: unknown;
  amountCharged?: number;
  currency?: string;
  /** An Offer category, or an Event category. */
  category?: Category;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsResponseSchema: Schema<EventsResponse> = s.object<EventsResponse>(
  {
    returnCode: s.optional(s.string()),
    eventId: s.optional(s.int()),
    status: s.optional(s.string()),
    paymentUrl: s.optional(s.unknown()),
    amountCharged: s.optional(s.int()),
    currency: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySchema)),
    _keysMap: {
      returnCode: "return_code",
      eventId: "event_id",
      paymentUrl: "payment_url",
      amountCharged: "amount_charged",
    },
  },
  { additionalProperties: s.json() },
);
