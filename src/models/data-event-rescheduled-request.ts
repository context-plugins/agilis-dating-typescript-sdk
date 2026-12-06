import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDataSchema, type EventData } from "./event-data.js";

export type DataEventRescheduledRequest = {
  /** The Event, in the same shape as an item of GET /events. */
  object: EventData;
  /** How many times it has been rescheduled. */
  rescheduleCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataEventRescheduledRequestSchema: Schema<DataEventRescheduledRequest> =
  s.object<DataEventRescheduledRequest>(
    {
      object: eventDataSchema,
      rescheduleCount: s.optional(s.int()),
      _keysMap: {
        rescheduleCount: "reschedule_count",
      },
    },
    { additionalProperties: s.json() },
  );
