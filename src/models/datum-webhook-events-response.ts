import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";
import { deliveryDatumSchema, type DeliveryDatum } from "./delivery-datum.js";
import { requestSchema, type Request } from "./request.js";

export type DatumWebhookEventsResponse = {
  id?: string;
  type?: string;
  created?: number;
  livemode?: boolean;
  test?: boolean;
  data?: Data;
  request?: Request;
  deliveries?: DeliveryDatum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datumWebhookEventsResponseSchema: Schema<DatumWebhookEventsResponse> =
  s.object<DatumWebhookEventsResponse>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.string()),
      created: s.optional(s.int()),
      livemode: s.optional(s.boolean()),
      test: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataSchema)),
      request: s.optional(s.lazy(() => requestSchema)),
      deliveries: s.optional(s.array(s.lazy(() => deliveryDatumSchema))),
    },
    { additionalProperties: s.json() },
  );
