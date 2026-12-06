import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ByDay = {
  /** The day, `YYYY-MM-DD`, in `time_zone`. */
  date?: string;
  /** Views and clicks on that day. */
  views?: number;
  /** Views and clicks on that day. */
  clicks?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byDaySchema: Schema<ByDay> = s.object<ByDay>(
  {
    date: s.optional(s.dateOnly()),
    views: s.optional(s.int()),
    clicks: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
