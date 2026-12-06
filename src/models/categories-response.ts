import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type CategoriesResponse = {
  categories?: Category[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesResponseSchema: Schema<CategoriesResponse> = s.object<CategoriesResponse>(
  {
    categories: s.optional(s.array(s.lazy(() => categorySchema))),
  },
  { additionalProperties: s.json() },
);
