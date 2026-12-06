import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An Offer category, or an Event category. */
export type Category = {
  /** Unique ID of the category. Example: `1` */
  categoryId?: number;
  /** Name of the category. Example: `"Retail"` */
  categoryName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categorySchema: Schema<Category> = s.object<Category>(
  {
    categoryId: s.optional(s.int()),
    categoryName: s.optional(s.string()),
    _keysMap: {
      categoryId: "category_id",
      categoryName: "category_name",
    },
  },
  { additionalProperties: s.json() },
);
