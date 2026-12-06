import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An interest that an Offer can target. */
export type Interest = {
  /** Unique ID of the interest. Example: `3` */
  interestId?: number;
  /** Name of the interest. Example: `"Cooking"` */
  interestName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interestSchema: Schema<Interest> = s.object<Interest>(
  {
    interestId: s.optional(s.int()),
    interestName: s.optional(s.string()),
    _keysMap: {
      interestId: "interest_id",
      interestName: "interest_name",
    },
  },
  { additionalProperties: s.json() },
);
