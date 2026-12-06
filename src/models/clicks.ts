import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byGenderSchema, type ByGender } from "./by-gender.js";
import { groupSchema, type Group } from "./group.js";

export type Clicks = {
  /**
   * The total over the groups shown. It is usually lower than `metrics`: members whose age or
   * gender isn't known, and hidden groups, are counted in `metrics` and `by_day` but in no group.
   */
  total?: number;
  /** `true` when at least one group is hidden. */
  hasHiddenGroups?: boolean;
  /**
   * Each gender's total over the groups shown, as `{gender, count}`. Hidden groups are left out, so
   * they can't be worked out by subtraction.
   */
  byGender?: ByGender[];
  /**
   * Every age group and gender, always 18 entries in the same order: age groups `18-24`, `25-34`,
   * `35-44`, `45-54`, `55-64` and `65+`, each with `Female`, `Male` and `Non-binary`.
   */
  groups?: Group[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clicksSchema: Schema<Clicks> = s.object<Clicks>(
  {
    total: s.optional(s.int()),
    hasHiddenGroups: s.optional(s.boolean()),
    byGender: s.optional(s.array(s.lazy(() => byGenderSchema))),
    groups: s.optional(s.array(s.lazy(() => groupSchema))),
    _keysMap: {
      hasHiddenGroups: "has_hidden_groups",
      byGender: "by_gender",
    },
  },
  { additionalProperties: s.json() },
);
