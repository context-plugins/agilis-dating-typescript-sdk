import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `TEST` or `LIVE`. Defaults to your API key's own mode. If sent, it must be your key's mode (HTTP
 * 403 otherwise). The Ad Unit price is the same in both.
 */
export const EnvironmentAgilisAdvertisingRestApiOffers = {
  Test: "TEST",
  Live: "LIVE",
  Test2: "test",
  Live2: "live",
} as const;
export type EnvironmentAgilisAdvertisingRestApiOffers =
  | (typeof EnvironmentAgilisAdvertisingRestApiOffers)[keyof typeof EnvironmentAgilisAdvertisingRestApiOffers]
  | (string & {});

export const environmentAgilisAdvertisingRestApiOffersSchema: EnumSchema<EnvironmentAgilisAdvertisingRestApiOffers> =
  s.enumOf<EnvironmentAgilisAdvertisingRestApiOffers>(EnvironmentAgilisAdvertisingRestApiOffers);
