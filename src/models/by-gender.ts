import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { genderSchema, type Gender } from "./gender.js";

export type ByGender = {
  gender?: Gender;
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byGenderSchema: Schema<ByGender> = s.object<ByGender>(
  {
    gender: s.optional(s.lazy(() => genderSchema)),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
