import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnvironmentListOffers = {
  Test: "test",
  Live: "live",
  Test2: "TEST",
  Live2: "LIVE",
} as const;
export type EnvironmentListOffers =
  | (typeof EnvironmentListOffers)[keyof typeof EnvironmentListOffers]
  | (string & {});

export const environmentListOffersSchema: EnumSchema<EnvironmentListOffers> =
  s.enumOf<EnvironmentListOffers>(EnvironmentListOffers);
