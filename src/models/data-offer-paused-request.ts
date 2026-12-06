import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerDataSchema, type OfferData } from "./offer-data.js";
import { pausedBySchema, type PausedBy } from "./paused-by.js";

export type DataOfferPausedRequest = {
  /** The Offer, in the same shape as an item of GET /offers. */
  object: OfferData;
  /** Who paused it: your organisation, or Agilis. */
  pausedBy?: PausedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOfferPausedRequestSchema: Schema<DataOfferPausedRequest> = s.object<DataOfferPausedRequest>(
  {
    object: offerDataSchema,
    pausedBy: s.optional(s.lazy(() => pausedBySchema)),
    _keysMap: {
      pausedBy: "paused_by",
    },
  },
  { additionalProperties: s.json() },
);
