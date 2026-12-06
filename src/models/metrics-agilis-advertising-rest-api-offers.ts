import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Views and clicks in the period. A view is a time a member opened your offer; a click is a time a
 * member selected its button, whatever its wording. A member who does either twice counts twice.
 */
export type MetricsAgilisAdvertisingRestApiOffers = {
  views?: number;
  clicks?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsAgilisAdvertisingRestApiOffersSchema: Schema<MetricsAgilisAdvertisingRestApiOffers> =
  s.object<MetricsAgilisAdvertisingRestApiOffers>(
    {
      views: s.optional(s.int()),
      clicks: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
