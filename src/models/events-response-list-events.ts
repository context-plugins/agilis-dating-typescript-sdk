import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";
import { pageSchema, type Page } from "./page.js";

export type EventsResponseListEvents = {
  data?: Event[];
  /**
   * Where a list response is in the whole list: the page size, how many items this page has, and
   * the cursor for the next page.
   */
  pagination?: Page;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsResponseListEventsSchema: Schema<EventsResponseListEvents> =
  s.object<EventsResponseListEvents>(
    {
      data: s.optional(s.array(s.lazy(() => eventSchema))),
      pagination: s.optional(s.lazy(() => pageSchema)),
    },
    { additionalProperties: s.json() },
  );
