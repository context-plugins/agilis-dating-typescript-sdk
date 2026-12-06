import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datumSchema, type Datum } from "./datum.js";

export type WebhookEndpointsResponse = {
  returnCode?: string;
  data?: Datum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointsResponseSchema: Schema<WebhookEndpointsResponse> =
  s.object<WebhookEndpointsResponse>(
    {
      returnCode: s.optional(s.string()),
      data: s.optional(s.array(s.lazy(() => datumSchema))),
      _keysMap: {
        returnCode: "return_code",
      },
    },
    { additionalProperties: s.json() },
  );
