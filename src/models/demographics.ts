import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clicksSchema, type Clicks } from "./clicks.js";
import { viewsSchema, type Views } from "./views.js";

/**
 * Views and clicks in the period by age group and gender, the split the Ad Portal shows. **To
 * protect members, a group with fewer than 5 views (or clicks) is hidden**, exactly as in the Ad
 * Portal and its exports.
 */
export type Demographics = {
  /**
   * The smallest group that is shown: `5` views (or clicks). A group of 1 to 4 is hidden; a group
   * of 0 is shown as 0.
   */
  minGroupSize?: number;
  views?: Views;
  clicks?: Clicks;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const demographicsSchema: Schema<Demographics> = s.object<Demographics>(
  {
    minGroupSize: s.optional(s.int()),
    views: s.optional(s.lazy(() => viewsSchema)),
    clicks: s.optional(s.lazy(() => clicksSchema)),
    _keysMap: {
      minGroupSize: "min_group_size",
    },
  },
  { additionalProperties: s.json() },
);
