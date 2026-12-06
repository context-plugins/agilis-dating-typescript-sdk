import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const For = {
  Offer: "offer",
  Event: "event",
  TopUp: "top_up",
} as const;
export type For = (typeof For)[keyof typeof For] | (string & {});

export const forSchema: EnumSchema<For> = s.enumOf<For>(For);
