import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricsSchema, type Metrics } from "./metrics.js";

export type EventsAnalyticsResponse = {
  eventId?: number;
  interval?: string;
  startsAt?: string;
  endsAt?: string;
  status?: string;
  metrics?: Metrics;
  asOf?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsAnalyticsResponseSchema: Schema<EventsAnalyticsResponse> =
  s.object<EventsAnalyticsResponse>(
    {
      eventId: s.optional(s.int()),
      interval: s.optional(s.string()),
      startsAt: s.optional(s.string()),
      endsAt: s.optional(s.string()),
      status: s.optional(s.string()),
      metrics: s.optional(s.lazy(() => metricsSchema)),
      asOf: s.optional(s.string()),
      _keysMap: {
        eventId: "event_id",
        startsAt: "starts_at",
        endsAt: "ends_at",
        asOf: "as_of",
      },
    },
    { additionalProperties: s.json() },
  );
