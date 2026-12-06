import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledEventSchema, type EnabledEvent } from "./enabled-event.js";

export type WebhookEndpointsRequest = {
  /**
   * Where to send events: an `https://` address with a host name (not an IP address), on the
   * standard port 443, that resolves to a public internet address. Up to 2,048 characters.
   */
  url: string;
  /**
   * The event types to send, or `["*"]` for all, including types added later. See
   * [Webhooks](https://www.agilis.dating/api-doc#webhooksSection) for the list.
   */
  enabledEvents: EnabledEvent[];
  /** Optional. What the endpoint is for, up to 255 characters. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointsRequestProperties: s.Shape<WebhookEndpointsRequest> = {
  url: s.string(),
  enabledEvents: s.array(s.lazy(() => enabledEventSchema)),
  description: s.optional(s.string()),
  _keysMap: {
    enabledEvents: "enabled_events",
  },
};

export const webhookEndpointsRequestInternalSchema: Schema<WebhookEndpointsRequest> =
  s.object<WebhookEndpointsRequest>(webhookEndpointsRequestProperties, { additionalProperties: s.json() });

export const webhookEndpointsRequestSchema: Schema<WebhookEndpointsRequest> = s.lazySchema(() =>
  s.object<WebhookEndpointsRequest>(
    {
      ...webhookEndpointsRequestProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
