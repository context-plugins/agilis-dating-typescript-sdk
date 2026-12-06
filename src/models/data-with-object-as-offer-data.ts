import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";

export type DataWithObjectAsOfferData = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataWithObjectAsOfferDataSchema: Schema<DataWithObjectAsOfferData> =
  s.object<DataWithObjectAsOfferData>(
    {
      object: offerDataSchema,
    },
    { additionalProperties: s.json() },
  );
