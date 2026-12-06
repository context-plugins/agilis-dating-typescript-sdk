import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { returnCodeSchema, type ReturnCode } from "../models/return-code.js";
import {
  typeListWebhookEventsSchema,
  type TypeListWebhookEvents,
} from "../models/type-list-webhook-events.js";
import {
  webhookEndpointsRequestUpdateWebhookEndpointInternalSchema,
  type WebhookEndpointsRequestUpdateWebhookEndpoint,
} from "../models/webhook-endpoints-request-update-webhook-endpoint.js";
import {
  webhookEndpointsRequestInternalSchema,
  type WebhookEndpointsRequest,
} from "../models/webhook-endpoints-request.js";
import {
  webhookEndpointsResponseCreateWebhookEndpointSchema,
  type WebhookEndpointsResponseCreateWebhookEndpoint,
} from "../models/webhook-endpoints-response-create-webhook-endpoint.js";
import {
  webhookEndpointsResponseDeleteWebhookEndpointSchema,
  type WebhookEndpointsResponseDeleteWebhookEndpoint,
} from "../models/webhook-endpoints-response-delete-webhook-endpoint.js";
import {
  webhookEndpointsResponseWithIdSchema,
  type WebhookEndpointsResponseWithId,
} from "../models/webhook-endpoints-response-with-id.js";
import {
  webhookEndpointsResponseSchema,
  type WebhookEndpointsResponse,
} from "../models/webhook-endpoints-response.js";
import {
  webhookEndpointsRollSecretRequestSchema,
  type WebhookEndpointsRollSecretRequest,
} from "../models/webhook-endpoints-roll-secret-request.js";
import {
  webhookEndpointsRollSecretResponseSchema,
  type WebhookEndpointsRollSecretResponse,
} from "../models/webhook-endpoints-roll-secret-response.js";
import {
  webhookEndpointsTestRequestSchema,
  type WebhookEndpointsTestRequest,
} from "../models/webhook-endpoints-test-request.js";
import {
  webhookEndpointsTestResponseSchema,
  type WebhookEndpointsTestResponse,
} from "../models/webhook-endpoints-test-response.js";
import {
  webhookEventsResendRequestSchema,
  type WebhookEventsResendRequest,
} from "../models/webhook-events-resend-request.js";
import {
  webhookEventsResendResponseSchema,
  type WebhookEventsResendResponse,
} from "../models/webhook-events-resend-response.js";
import {
  webhookEventsResponseGetWebhookEventSchema,
  type WebhookEventsResponseGetWebhookEvent,
} from "../models/webhook-events-response-get-webhook-event.js";
import {
  webhookEventsResponseSchema,
  type WebhookEventsResponse,
} from "../models/webhook-events-response.js";
import type { Servers } from "../servers.js";

export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Webhook Endpoint
   *
   * @remarks
   * Adds an endpoint that Agilis will send events to. **The response includes `secret`, shown only
   * this once:** store it safely and use it to check the `Agilis-Signature` header of every event.
   * Up to 16 endpoints per mode. Org Admin and Developer API keys only; an Advertiser's key is
   * refused (HTTP 403, `E2`). Endpoints belong to the organisation and to your key's mode: a TEST
   * key sees TEST endpoints only.
   *
   * @returns S1: Endpoint created. It starts receiving events straight away.
   *
   * @throws {@link Webhooks.CreateWebhookEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhookEndpoint(
    request: Webhooks.CreateWebhookEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsResponseCreateWebhookEndpoint, Webhooks.CreateWebhookEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhook-endpoints"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: webhookEndpointsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookEndpointsResponseCreateWebhookEndpointSchema },
        errorFactory: Webhooks.CreateWebhookEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Webhook Endpoint
   *
   * @remarks
   * Deletes an endpoint. Nothing more is sent to it, including retries already scheduled. This
   * cannot be undone.
   *
   * @returns S1: Endpoint deleted.
   *
   * @throws {@link Webhooks.DeleteWebhookEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhookEndpoint(
    request: Webhooks.DeleteWebhookEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsResponseDeleteWebhookEndpoint, Webhooks.DeleteWebhookEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/webhook-endpoints/{endpoint_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "endpoint_id", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointsResponseDeleteWebhookEndpointSchema },
        errorFactory: Webhooks.DeleteWebhookEndpointError,
      },
      options,
    );
  }

  /**
   * Get Webhook Endpoint
   *
   * @remarks
   * One endpoint, without its secret. `failing_since` is when deliveries to it started failing
   * (`null` while they succeed); `disabled_by` is `business` when you turned it off, `system` when
   * Agilis turned it off after 3 days of failures, or `agilis` when Agilis support did.
   *
   * @returns S1: Endpoint returned.
   *
   * @throws {@link Webhooks.GetWebhookEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhookEndpoint(
    request: Webhooks.GetWebhookEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsResponseWithId, Webhooks.GetWebhookEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhook-endpoints/{endpoint_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "endpoint_id", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointsResponseWithIdSchema },
        errorFactory: Webhooks.GetWebhookEndpointError,
      },
      options,
    );
  }

  /**
   * Get Webhook Event
   *
   * @remarks
   * One webhook event: what was sent, and each delivery's status, attempts and last result.
   *
   * @returns S1: Event returned.
   *
   * @throws {@link Webhooks.GetWebhookEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhookEvent(
    request: Webhooks.GetWebhookEventRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEventsResponseGetWebhookEvent, Webhooks.GetWebhookEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhook-events/{webhook_event_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "webhook_event_id", value: request.webhookEventId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEventsResponseGetWebhookEventSchema },
        errorFactory: Webhooks.GetWebhookEventError,
      },
      options,
    );
  }

  /**
   * List Webhook Endpoints
   *
   * @remarks
   * Your organisation's webhook endpoints in your key's mode. The signing secret is never returned
   * here: it is shown only when the endpoint is created and when its secret is rolled. Org Admin
   * and Developer API keys only; an Advertiser's key is refused (HTTP 403, `E2`). Endpoints belong
   * to the organisation and to your key's mode: a TEST key sees TEST endpoints only.
   *
   * @returns S1: Endpoints returned (up to 16).
   *
   * @throws {@link Webhooks.ListWebhookEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookEndpoints(
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsResponse, Webhooks.ListWebhookEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhook-endpoints"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointsResponseSchema },
        errorFactory: Webhooks.ListWebhookEndpointsError,
      },
      options,
    );
  }

  /**
   * List Webhook Events
   *
   * @remarks
   * Webhook events of the last 30 days in your key's mode, newest first, each with its deliveries
   * to your endpoints. Use it to find events your server missed. Org Admin and Developer API keys
   * only; an Advertiser's key is refused (HTTP 403, `E2`). Endpoints belong to the organisation and
   * to your key's mode: a TEST key sees TEST endpoints only.
   *
   * @returns S1: Events returned.
   *
   * @throws {@link Webhooks.ListWebhookEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookEvents(
    request: Webhooks.ListWebhookEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<WebhookEventsResponse, Webhooks.ListWebhookEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhook-events"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeListWebhookEventsSchema)),
          },
          { name: "delivery_success", value: request.deliverySuccess, schema: s.optional(s.boolean()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEventsResponseSchema },
        errorFactory: Webhooks.ListWebhookEventsError,
      },
      options,
    );
  }

  /**
   * Resend Webhook Event
   *
   * @remarks
   * Sends an event again now, exactly as first sent (same `id`, so your server can recognise a
   * repeat), to one endpoint or to every endpoint it went to. Events can be resent for 15 days.
   * Endpoints that are turned off are skipped.
   *
   * @returns S1: Sent. `deliveries` has each result.
   *
   * @throws {@link Webhooks.ResendWebhookEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resendWebhookEvent(
    request: Webhooks.ResendWebhookEventRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEventsResendResponse, Webhooks.ResendWebhookEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhook-events/{webhook_event_id}/resend"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "webhook_event_id", value: request.webhookEventId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webhookEventsResendRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: webhookEventsResendResponseSchema },
        errorFactory: Webhooks.ResendWebhookEventError,
      },
      options,
    );
  }

  /**
   * Roll Webhook Secret
   *
   * @remarks
   * Replaces an endpoint's signing secret. **The new secret is in the response, shown only this
   * once.** Until `expires_in` passes, every event is signed with both the new and the old secret
   * (two `v1` values in `Agilis-Signature`), so you can update your server without missing any.
   *
   * @returns S1: Secret replaced.
   *
   * @throws {@link Webhooks.RollWebhookSecretError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rollWebhookSecret(
    request: Webhooks.RollWebhookSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsRollSecretResponse, Webhooks.RollWebhookSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhook-endpoints/{endpoint_id}/roll-secret"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "endpoint_id", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webhookEndpointsRollSecretRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: webhookEndpointsRollSecretResponseSchema },
        errorFactory: Webhooks.RollWebhookSecretError,
      },
      options,
    );
  }

  /**
   * Send Test Webhook
   *
   * @remarks
   * Sends one sample event to the endpoint now, signed like any other, with `"test": true` in its
   * body, and answers with the result. `data.object` is your organisation's latest Offer or Event
   * in this mode, or `null` if there is none. A test event is never retried and never counts
   * towards the endpoint failing.
   *
   * @returns S1: Sent. `delivery.status` is `succeeded` when your server answered 2xx within 10
   * seconds, otherwise `failed` with `last_http_status` or `last_error`.
   *
   * @throws {@link Webhooks.SendTestWebhookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendTestWebhook(
    request: Webhooks.SendTestWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsTestResponse, Webhooks.SendTestWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhook-endpoints/{endpoint_id}/test"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "endpoint_id", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webhookEndpointsTestRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: webhookEndpointsTestResponseSchema },
        errorFactory: Webhooks.SendTestWebhookError,
      },
      options,
    );
  }

  /**
   * Update Webhook Endpoint
   *
   * @remarks
   * Changes an endpoint. Send only what changes. Turning an endpoint back on (`enabled`) clears its
   * failing state; events that stopped being retried while it was off are not sent again unless you
   * resend them. An endpoint that Agilis support turned off can only be turned back on by Agilis
   * support.
   *
   * @returns S1: Endpoint updated.
   *
   * @throws {@link Webhooks.UpdateWebhookEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWebhookEndpoint(
    request: Webhooks.UpdateWebhookEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointsResponseWithId, Webhooks.UpdateWebhookEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/webhook-endpoints/{endpoint_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "endpoint_id", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webhookEndpointsRequestUpdateWebhookEndpointInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: webhookEndpointsResponseWithIdSchema },
        errorFactory: Webhooks.UpdateWebhookEndpointError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type CreateWebhookEndpointRequest = {
    body: WebhookEndpointsRequest;
  };

  export class CreateWebhookEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookEndpointError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type DeleteWebhookEndpointRequest = {
    /** The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` */
    endpointId: string;
  };

  export class DeleteWebhookEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebhookEndpointError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type GetWebhookEndpointRequest = {
    /** The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` */
    endpointId: string;
  };

  export class GetWebhookEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhookEndpointError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type GetWebhookEventRequest = {
    /** The webhook event id. Example: `whevt_01JD2Y8B3C4D5E6F7G8H9J0K1M` */
    webhookEventId: string;
  };

  export class GetWebhookEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhookEventError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export class ListWebhookEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookEndpointsError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type ListWebhookEventsRequest = {
    /** Only events of this type. */
    type?: TypeListWebhookEvents;
    /**
     * `false`: only events not yet delivered to every endpoint. `true`: only events delivered
     * everywhere.
     */
    deliverySuccess?: boolean;
    /** Page size, 1 to 100. Default 20. */
    limit?: number;
    /** The `next_cursor` of the previous page. */
    cursor?: string;
  };

  export const listWebhookEventsRequestSchema: Schema<ListWebhookEventsRequest> = s.lazySchema(() =>
    s.object<ListWebhookEventsRequest>({
      type: s.optional(s.lazy(() => typeListWebhookEventsSchema)),
      deliverySuccess: s.optional(s.boolean()),
      limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      cursor: s.optional(s.string()),
    }),
  );

  export class ListWebhookEventsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookEventsError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type ResendWebhookEventRequest = {
    /** The webhook event id. Example: `whevt_01JD2Y8B3C4D5E6F7G8H9J0K1M` */
    webhookEventId: string;
    body?: WebhookEventsResendRequest;
  };

  export class ResendWebhookEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResendWebhookEventError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type RollWebhookSecretRequest = {
    /** The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` */
    endpointId: string;
    body?: WebhookEndpointsRollSecretRequest;
  };

  export class RollWebhookSecretError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<RollWebhookSecretError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type SendTestWebhookRequest = {
    /** The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` */
    endpointId: string;
    body?: WebhookEndpointsTestRequest;
  };

  export class SendTestWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Declared<"returnCode6", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendTestWebhookError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode6", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type UpdateWebhookEndpointRequest = {
    /** The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` */
    endpointId: string;
    body?: WebhookEndpointsRequestUpdateWebhookEndpoint;
  };

  export class UpdateWebhookEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Declared<"returnCode6", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWebhookEndpointError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode6", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }
}
