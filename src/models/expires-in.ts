import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How long the old secret keeps signing. Default `24h`. `now` stops it at once, for a secret that
 * may have leaked.
 */
export const ExpiresIn = {
  Now: "now",
  _1H: "1h",
  _24H: "24h",
  _7D: "7d",
} as const;
export type ExpiresIn = (typeof ExpiresIn)[keyof typeof ExpiresIn] | (string & {});

export const expiresInSchema: EnumSchema<ExpiresIn> = s.enumOf<ExpiresIn>(ExpiresIn);
