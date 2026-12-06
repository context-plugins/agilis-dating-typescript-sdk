import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";
import { resumedBySchema, type ResumedBy } from "./resumed-by.js";

export type DataOfferResumedRequest = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** Who resumed it: your organisation, or Agilis. */
  resumedBy?: ResumedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOfferResumedRequestSchema: Schema<DataOfferResumedRequest> =
  s.object<DataOfferResumedRequest>(
    {
      object: offerDataSchema,
      resumedBy: s.optional(s.lazy(() => resumedBySchema)),
      _keysMap: {
        resumedBy: "resumed_by",
      },
    },
    { additionalProperties: s.json() },
  );
