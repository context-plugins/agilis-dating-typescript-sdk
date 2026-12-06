import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDataSchema, type EventData } from "./event-data.js";

export type DataEventUpdatedRequest = {
  /** The Event, in the same shape as an item of GET /events. */
  object: EventData;
  /** The fields that changed. */
  changedFields?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataEventUpdatedRequestSchema: Schema<DataEventUpdatedRequest> =
  s.object<DataEventUpdatedRequest>(
    {
      object: eventDataSchema,
      changedFields: s.optional(s.array(s.string())),
      _keysMap: {
        changedFields: "changed_fields",
      },
    },
    { additionalProperties: s.json() },
  );
