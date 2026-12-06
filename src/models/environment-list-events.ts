import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnvironmentListEvents = {
  Test: "test",
  Live: "live",
  Test2: "TEST",
  Live2: "LIVE",
} as const;
export type EnvironmentListEvents =
  | (typeof EnvironmentListEvents)[keyof typeof EnvironmentListEvents]
  | (string & {});

export const environmentListEventsSchema: EnumSchema<EnvironmentListEvents> =
  s.enumOf<EnvironmentListEvents>(EnvironmentListEvents);
