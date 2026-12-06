import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `disabled` stops sending events to it; `enabled` starts again. */
export const Status = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
