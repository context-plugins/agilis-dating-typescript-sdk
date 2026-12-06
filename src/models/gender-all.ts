import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GenderAll = {
  Male: "Male",
  Female: "Female",
  NonBinary: "Non-binary",
  All: "All",
} as const;
export type GenderAll = (typeof GenderAll)[keyof typeof GenderAll] | (string & {});

export const genderAllSchema: EnumSchema<GenderAll> = s.enumOf<GenderAll>(GenderAll);
