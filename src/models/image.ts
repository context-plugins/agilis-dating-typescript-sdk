import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cropSchema, type Crop } from "./crop.js";

export type Image = {
  previewUrl?: string;
  width?: number;
  height?: number;
  masterWidth?: number;
  masterHeight?: number;
  crop?: Crop;
  previewToken?: string;
  expiresAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    previewUrl: s.optional(s.string()),
    width: s.optional(s.int()),
    height: s.optional(s.int()),
    masterWidth: s.optional(s.int()),
    masterHeight: s.optional(s.int()),
    crop: s.optional(s.lazy(() => cropSchema)),
    previewToken: s.optional(s.string()),
    expiresAt: s.optional(s.string()),
    _keysMap: {
      previewUrl: "preview_url",
      masterWidth: "master_width",
      masterHeight: "master_height",
      previewToken: "preview_token",
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
