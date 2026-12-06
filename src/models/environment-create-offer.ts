import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `TEST` or `LIVE`, in capitals. Must be your API key's own mode: a `pk_live_` key creates LIVE
 * offers only, a `pk_test_` key TEST offers only.
 */
export const EnvironmentCreateOffer = {
  Test: "TEST",
  Live: "LIVE",
} as const;
export type EnvironmentCreateOffer =
  | (typeof EnvironmentCreateOffer)[keyof typeof EnvironmentCreateOffer]
  | (string & {});

export const environmentCreateOfferSchema: EnumSchema<EnvironmentCreateOffer> =
  s.enumOf<EnvironmentCreateOffer>(EnvironmentCreateOffer);
