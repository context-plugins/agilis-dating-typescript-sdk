import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventsRescheduleRequest = {
  /** ISO 8601, UTC only. In the future, no more than 5 years ahead. */
  startsAt: Date;
  /** ISO 8601, UTC only. After `starts_at`. */
  endsAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsRescheduleRequestSchema: Schema<EventsRescheduleRequest> =
  s.object<EventsRescheduleRequest>(
    {
      startsAt: s.dateTime(),
      endsAt: s.dateTime(),
      _keysMap: {
        startsAt: "starts_at",
        endsAt: "ends_at",
      },
    },
    { additionalProperties: s.json() },
  );
