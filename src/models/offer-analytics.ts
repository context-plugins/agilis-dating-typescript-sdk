import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byDaySchema, type ByDay } from "./by-day.js";
import { demographicsSchema, type Demographics } from "./demographics.js";
import { intervalSchema, type Interval } from "./interval.js";
import {
  metricsAgilisAdvertisingRestApiOffersSchema,
  type MetricsAgilisAdvertisingRestApiOffers,
} from "./metrics-agilis-advertising-rest-api-offers.js";

/**
 * The results of one Offer over a period: views and clicks in total, for each day, and by age group
 * and gender, with groups of fewer than 5 hidden to protect members.
 */
export type OfferAnalytics = {
  offerId?: number;
  interval?: Interval;
  /** When the offer starts. */
  startDatetime?: string | null;
  /** When the offer ends. */
  endDatetime?: string | null;
  /** Awaiting Payment, Active, Paused or Ended. */
  status?: string;
  /**
   * Views and clicks in the period. A view is a time a member opened your offer; a click is a time
   * a member selected its button, whatever its wording. A member who does either twice counts
   * twice.
   */
  metrics?: MetricsAgilisAdvertisingRestApiOffers;
  /**
   * The time zone the days in `by_day` are in: the time zone of the account that owns the API key,
   * as set in the Ad Portal (`"Europe/London"` when none is set). Days follow the local clock,
   * including when the clocks change.
   */
  timeZone?: string;
  /**
   * One entry per calendar day in `time_zone` that the period touches, oldest first, ending today,
   * with days that had no views or clicks included as `0`. The first day holds only the part of it
   * inside the period, and today only the part so far, so the entries always add up to `metrics`.
   * Because the period runs back from now, `7d` usually has 8 entries. For `all`, the days run from
   * the offer's start day to today, or to its end day if it has ended.
   */
  byDay?: ByDay[];
  /**
   * Views and clicks in the period by age group and gender, the split the Ad Portal shows. **To
   * protect members, a group with fewer than 5 views (or clicks) is hidden**, exactly as in the Ad
   * Portal and its exports.
   */
  demographics?: Demographics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerAnalyticsSchema: Schema<OfferAnalytics> = s.object<OfferAnalytics>(
  {
    offerId: s.optional(s.int()),
    interval: s.optional(s.lazy(() => intervalSchema)),
    startDatetime: s.optionalNullable(s.string()),
    endDatetime: s.optionalNullable(s.string()),
    status: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => metricsAgilisAdvertisingRestApiOffersSchema)),
    timeZone: s.optional(s.string()),
    byDay: s.optional(s.array(s.lazy(() => byDaySchema))),
    demographics: s.optional(s.lazy(() => demographicsSchema)),
    _keysMap: {
      offerId: "offer_id",
      startDatetime: "start_datetime",
      endDatetime: "end_datetime",
      timeZone: "time_zone",
      byDay: "by_day",
    },
  },
  { additionalProperties: s.json() },
);
