import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `TEST` or `LIVE`. Must be your API key's own mode (HTTP 403 otherwise). Decides whether
 * `balance_after` subtracts the fee; `balance` is the balance for that mode.
 */
export const Environment = {
  Test: "TEST",
  Live: "LIVE",
} as const;
export type Environment = (typeof Environment)[keyof typeof Environment] | (string & {});

export const environmentSchema: EnumSchema<Environment> = s.enumOf<Environment>(Environment);
