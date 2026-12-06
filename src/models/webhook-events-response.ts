import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  datumWebhookEventsResponseSchema,
  type DatumWebhookEventsResponse,
} from "./datum-webhook-events-response.js";
import { pageSchema, type Page } from "./page.js";

export type WebhookEventsResponse = {
  returnCode?: string;
  data?: DatumWebhookEventsResponse[];
  /**
   * Where a list response is in the whole list: the page size, how many items this page has, and
   * the cursor for the next page.
   */
  pagination?: Page;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventsResponseSchema: Schema<WebhookEventsResponse> = s.object<WebhookEventsResponse>(
  {
    returnCode: s.optional(s.string()),
    data: s.optional(s.array(s.lazy(() => datumWebhookEventsResponseSchema))),
    pagination: s.optional(s.lazy(() => pageSchema)),
    _keysMap: {
      returnCode: "return_code",
    },
  },
  { additionalProperties: s.json() },
);
