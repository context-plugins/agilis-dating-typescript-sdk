import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interestSchema, type Interest } from "./interest.js";

export type InterestsResponse = {
  interests?: Interest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interestsResponseSchema: Schema<InterestsResponse> = s.object<InterestsResponse>(
  {
    interests: s.optional(s.array(s.lazy(() => interestSchema))),
  },
  { additionalProperties: s.json() },
);
