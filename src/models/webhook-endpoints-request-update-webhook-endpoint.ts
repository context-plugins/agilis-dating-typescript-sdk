import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledEventSchema, type EnabledEvent } from "./enabled-event.js";
import { statusSchema, type Status } from "./status.js";

export type WebhookEndpointsRequestUpdateWebhookEndpoint = {
  /**
   * Where to send events: an `https://` address with a host name (not an IP address), on the
   * standard port 443, that resolves to a public internet address. Up to 2,048 characters.
   */
  url?: string;
  /**
   * The event types to send, or `["*"]` for all, including types added later. See
   * [Webhooks](https://www.agilis.dating/api-doc#webhooksSection) for the list.
   */
  enabledEvents?: EnabledEvent[];
  /** Up to 255 characters, or `null` to clear it. */
  description?: string;
  /** `disabled` stops sending events to it; `enabled` starts again. */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointsRequestUpdateWebhookEndpointProperties: s.Shape<WebhookEndpointsRequestUpdateWebhookEndpoint> =
  {
    url: s.optional(s.string()),
    enabledEvents: s.optional(s.array(s.lazy(() => enabledEventSchema))),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    _keysMap: {
      enabledEvents: "enabled_events",
    },
  };

export const webhookEndpointsRequestUpdateWebhookEndpointInternalSchema: Schema<WebhookEndpointsRequestUpdateWebhookEndpoint> =
  s.object<WebhookEndpointsRequestUpdateWebhookEndpoint>(
    webhookEndpointsRequestUpdateWebhookEndpointProperties,
    { additionalProperties: s.json() },
  );

export const webhookEndpointsRequestUpdateWebhookEndpointSchema: Schema<WebhookEndpointsRequestUpdateWebhookEndpoint> =
  s.lazySchema(() =>
    s.object<WebhookEndpointsRequestUpdateWebhookEndpoint>(
      {
        ...webhookEndpointsRequestUpdateWebhookEndpointProperties,
        url: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );
