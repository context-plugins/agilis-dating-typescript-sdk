import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type EventsResponseEditEvent = {
  returnCode?: string;
  message?: string;
  eventId?: number;
  status?: string;
  /** An Offer category, or an Event category. */
  category?: Category;
  changedFields?: string[];
  image?: string;
  imageLarge?: string;
  venueChanged?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsResponseEditEventSchema: Schema<EventsResponseEditEvent> =
  s.object<EventsResponseEditEvent>(
    {
      returnCode: s.optional(s.string()),
      message: s.optional(s.string()),
      eventId: s.optional(s.int()),
      status: s.optional(s.string()),
      category: s.optional(s.lazy(() => categorySchema)),
      changedFields: s.optional(s.array(s.string())),
      image: s.optional(s.string()),
      imageLarge: s.optional(s.string()),
      venueChanged: s.optional(s.boolean()),
      _keysMap: {
        returnCode: "return_code",
        eventId: "event_id",
        changedFields: "changed_fields",
        imageLarge: "image_large",
        venueChanged: "venue_changed",
      },
    },
    { additionalProperties: s.json() },
  );
