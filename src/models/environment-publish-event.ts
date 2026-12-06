import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `TEST` or `LIVE`. Must be your API key's own mode: a `pk_live_` key publishes LIVE events only, a
 * `pk_test_` key TEST events only (HTTP 403 otherwise). A TEST event is validated, classified and
 * moderated in full, including the balance check against your TEST balance, but is never charged,
 * never invoiced and never shown to members.
 */
export const EnvironmentPublishEvent = {
  Test: "TEST",
  Live: "LIVE",
} as const;
export type EnvironmentPublishEvent =
  | (typeof EnvironmentPublishEvent)[keyof typeof EnvironmentPublishEvent]
  | (string & {});

export const environmentPublishEventSchema: EnumSchema<EnvironmentPublishEvent> =
  s.enumOf<EnvironmentPublishEvent>(EnvironmentPublishEvent);
