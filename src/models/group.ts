import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ageGroupSchema, type AgeGroup } from "./age-group.js";
import { genderSchema, type Gender } from "./gender.js";

export type Group = {
  ageGroup?: AgeGroup;
  gender?: Gender;
  /**
   * Views (or clicks) from members in this group. `null` when the group is hidden: the number is
   * never sent.
   */
  count?: number | null;
  /** `true` when the group had 1 to 4 views (or clicks) and is hidden. */
  hidden?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    ageGroup: s.optional(s.lazy(() => ageGroupSchema)),
    gender: s.optional(s.lazy(() => genderSchema)),
    count: s.optionalNullable(s.int()),
    hidden: s.optional(s.boolean()),
    _keysMap: {
      ageGroup: "age_group",
    },
  },
  { additionalProperties: s.json() },
);
