import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AgeGroup = {
  _1824: "18-24",
  _2534: "25-34",
  _3544: "35-44",
  _4554: "45-54",
  _5564: "55-64",
  _65: "65+",
} as const;
export type AgeGroup = (typeof AgeGroup)[keyof typeof AgeGroup] | (string & {});

export const ageGroupSchema: EnumSchema<AgeGroup> = s.enumOf<AgeGroup>(AgeGroup);
