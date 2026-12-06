import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageAgilisAdvertisingRestApiReference = {
  maxMb?: number;
  minWidth?: number;
  minHeight?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAgilisAdvertisingRestApiReferenceSchema: Schema<ImageAgilisAdvertisingRestApiReference> =
  s.object<ImageAgilisAdvertisingRestApiReference>(
    {
      maxMb: s.optional(s.int()),
      minWidth: s.optional(s.int()),
      minHeight: s.optional(s.int()),
      _keysMap: {
        maxMb: "max_mb",
        minWidth: "min_width",
        minHeight: "min_height",
      },
    },
    { additionalProperties: s.json() },
  );
