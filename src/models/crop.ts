import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crop = {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cropSchema: Schema<Crop> = s.object<Crop>(
  {
    x: s.optional(s.int()),
    y: s.optional(s.int()),
    w: s.optional(s.int()),
    h: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
