import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Also documented:
 *
 * - `spending_limit`: LIVE keys only, and only when `estimated_cost` would go over one of your
 *   organisation's spending limits: `message` plus the same fields as `limit` in `E17`. Creating
 *   this Offer would be refused with `E17`.
 */
export type OffersPriceEstimateResponse = {
  returnCode?: string;
  /** Size of the offer in **Ad Units**. Not money. */
  priceEstimate?: number;
  /**
   * Agilis users the offer would reach. `0` means it cannot be created as specified: widen the
   * radius or broaden the targeting.
   */
  matchingUsers?: number;
  /** The same figure, under a clearer name. `price_estimate` is kept for existing integrations. */
  adUnits?: number;
  /**
   * Price of one Ad Unit in `currency`, to 6 decimal places: £0.001 × the day's European Central
   * Bank rate.
   */
  adUnitPrice?: number;
  /** **The money the offer will cost.** Compare this with your balance. */
  estimatedCost?: number;
  /** Your organisation's billing currency. */
  currency?: string;
  /** The rate used, per pound sterling. `1` for GBP. */
  exchangeRatePerGbp?: number;
  /** The rate's date (`YYYY-MM-DD`); `null` for GBP. */
  exchangeRateDate?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offersPriceEstimateResponseSchema: Schema<OffersPriceEstimateResponse> =
  s.object<OffersPriceEstimateResponse>(
    {
      returnCode: s.optional(s.string()),
      priceEstimate: s.optional(s.int()),
      matchingUsers: s.optional(s.int()),
      adUnits: s.optional(s.int()),
      adUnitPrice: s.optional(s.float64()),
      estimatedCost: s.optional(s.float64()),
      currency: s.optional(s.string()),
      exchangeRatePerGbp: s.optional(s.int()),
      exchangeRateDate: s.optional(s.unknown()),
      _keysMap: {
        returnCode: "return_code",
        priceEstimate: "price_estimate",
        matchingUsers: "matching_users",
        adUnits: "ad_units",
        adUnitPrice: "ad_unit_price",
        estimatedCost: "estimated_cost",
        exchangeRatePerGbp: "exchange_rate_per_gbp",
        exchangeRateDate: "exchange_rate_date",
      },
    },
    { additionalProperties: s.json() },
  );
