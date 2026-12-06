import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDataSchema, type EventData } from "./event-data.js";

export type DataWithObjectAsEventData = {
  /** The Event, in the same shape as an item of GET /events. */
  object: EventData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataWithObjectAsEventDataSchema: Schema<DataWithObjectAsEventData> =
  s.object<DataWithObjectAsEventData>(
    {
      object: eventDataSchema,
    },
    { additionalProperties: s.json() },
  );
