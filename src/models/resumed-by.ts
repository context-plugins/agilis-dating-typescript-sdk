import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Who resumed it: your organisation, or Agilis. */
export const ResumedBy = {
  Business: "business",
  Agilis: "agilis",
} as const;
export type ResumedBy = (typeof ResumedBy)[keyof typeof ResumedBy] | (string & {});

export const resumedBySchema: EnumSchema<ResumedBy> = s.enumOf<ResumedBy>(ResumedBy);
