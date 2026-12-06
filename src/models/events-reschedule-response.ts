import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventsRescheduleResponse = {
  returnCode?: string;
  message?: string;
  eventId?: number;
  status?: string;
  startsAt?: string;
  endsAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsRescheduleResponseSchema: Schema<EventsRescheduleResponse> =
  s.object<EventsRescheduleResponse>(
    {
      returnCode: s.optional(s.string()),
      message: s.optional(s.string()),
      eventId: s.optional(s.int()),
      status: s.optional(s.string()),
      startsAt: s.optional(s.string()),
      endsAt: s.optional(s.string()),
      _keysMap: {
        returnCode: "return_code",
        eventId: "event_id",
        startsAt: "starts_at",
        endsAt: "ends_at",
      },
    },
    { additionalProperties: s.json() },
  );
