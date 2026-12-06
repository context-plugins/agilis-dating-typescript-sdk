import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerSchema, type Offer } from "./offer.js";

export type Data = {
  /**
   * An Offer: a time-limited deal shown to Agilis members near the business, in the mode of the API
   * key that reads it.
   */
  object?: Offer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSchema: Schema<Data> = s.object<Data>(
  {
    object: s.optional(s.lazy(() => offerSchema)),
  },
  { additionalProperties: s.json() },
);
