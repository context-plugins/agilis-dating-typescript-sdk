import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Who paused it: your organisation, or Agilis. */
export const PausedBy = {
  Business: "business",
  Agilis: "agilis",
} as const;
export type PausedBy = (typeof PausedBy)[keyof typeof PausedBy] | (string & {});

export const pausedBySchema: EnumSchema<PausedBy> = s.enumOf<PausedBy>(PausedBy);
