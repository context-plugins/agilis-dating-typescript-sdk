import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventStatus = {
  Upcoming: "upcoming",
  Scheduled: "scheduled",
  Rescheduled: "rescheduled",
  Cancelled: "cancelled",
  Ended: "ended",
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus] | (string & {});

export const eventStatusSchema: EnumSchema<EventStatus> = s.enumOf<EventStatus>(EventStatus);
