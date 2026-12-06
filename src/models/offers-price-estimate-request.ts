import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentAgilisAdvertisingRestApiOffersSchema,
  type EnvironmentAgilisAdvertisingRestApiOffers,
} from "./environment-agilis-advertising-rest-api-offers.js";
import { genderAllSchema, type GenderAll } from "./gender-all.js";

export type OffersPriceEstimateRequest = {
  /**
   * ISO 8601, UTC. Now or later: a start more than 60 seconds before now (UTC) is refused with
   * `E1`. Example: `"2027-07-10T08:00:00Z"`
   */
  startDatetime: Date;
  /** ISO 8601, UTC. Example: `"2027-07-12T20:30:00Z"` */
  endDatetime: Date;
  /** Latitude and longitude. Example: `[51.5074, -0.1278]` */
  location: number[];
  /** Miles, minimum 5, maximum 30. Example: `10` */
  radius: number;
  /**
   * One or more of `Male`, `Female`, `Non-binary`, `All`. Omit, or include `All`, to reach every
   * gender. Example: `["Male", "Female"]`
   */
  gender?: GenderAll[];
  /**
   * Interest ids from `GET /interests`. A user matches if they share any of them. Omit to apply no
   * interest filter. Example: `[3, 7]`
   */
  interests?: number[];
  /**
   * `TEST` or `LIVE`. Defaults to your API key's own mode. If sent, it must be your key's mode
   * (HTTP 403 otherwise). The Ad Unit price is the same in both.
   */
  environment?: EnvironmentAgilisAdvertisingRestApiOffers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const offersPriceEstimateRequestProperties: s.Shape<OffersPriceEstimateRequest> = {
  startDatetime: s.dateTime(),
  endDatetime: s.dateTime(),
  location: s.array(s.float64()),
  radius: s.int(),
  gender: s.optional(s.array(s.lazy(() => genderAllSchema))),
  interests: s.optional(s.array(s.int())),
  environment: s.optional(s.lazy(() => environmentAgilisAdvertisingRestApiOffersSchema)),
  _keysMap: {
    startDatetime: "start_datetime",
    endDatetime: "end_datetime",
  },
};

export const offersPriceEstimateRequestInternalSchema: Schema<OffersPriceEstimateRequest> =
  s.object<OffersPriceEstimateRequest>(offersPriceEstimateRequestProperties, {
    additionalProperties: s.json(),
  });

export const offersPriceEstimateRequestSchema: Schema<OffersPriceEstimateRequest> = s.lazySchema(() =>
  s.object<OffersPriceEstimateRequest>(
    {
      ...offersPriceEstimateRequestProperties,
      location: s.array(s.float64()).check(s.minLength(2), s.maxLength(2)),
      radius: s.int().check(s.gte(5), s.lte(30)),
    },
    { additionalProperties: s.json() },
  ),
);
