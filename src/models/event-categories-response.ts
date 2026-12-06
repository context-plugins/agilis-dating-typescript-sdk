import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type EventCategoriesResponse = {
  categories?: Category[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventCategoriesResponseSchema: Schema<EventCategoriesResponse> =
  s.object<EventCategoriesResponse>(
    {
      categories: s.optional(s.array(s.lazy(() => categorySchema))),
    },
    { additionalProperties: s.json() },
  );
