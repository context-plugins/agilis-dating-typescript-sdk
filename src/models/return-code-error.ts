import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The body of an error response: a return code, scoped to the endpoint, and a message. */
export type ReturnCodeError = {
  /**
   * S1/S2 on success, E1–E16 on error. The meaning depends on the endpoint: see its x-return-codes.
   */
  returnCode?: string | null;
  /** What went wrong, in English. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const returnCodeErrorSchema: Schema<ReturnCodeError> = s.object<ReturnCodeError>(
  {
    returnCode: s.optionalNullable(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      returnCode: "return_code",
    },
  },
  { additionalProperties: s.json() },
);
