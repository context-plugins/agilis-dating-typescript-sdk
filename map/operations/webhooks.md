<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 10 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agilis-dating`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhookEndpoint

- **Signature**: `createWebhookEndpoint(request: Webhooks.CreateWebhookEndpointRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsResponseCreateWebhookEndpoint, Webhooks.CreateWebhookEndpointError>`
- **Wire**: `POST /webhook-endpoints`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpointsResponseCreateWebhookEndpoint`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.CreateWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [409] `ReturnCode` · `"returnCode5"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.CreateWebhookEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WebhookEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsRequest` | `webhookEndpointsRequestSchema` | `src/models/webhook-endpoints-request.ts` |
| `WebhookEndpointsResponseCreateWebhookEndpoint` | `webhookEndpointsResponseCreateWebhookEndpointSchema` | `src/models/webhook-endpoints-response-create-webhook-endpoint.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### deleteWebhookEndpoint

- **Signature**: `deleteWebhookEndpoint(request: Webhooks.DeleteWebhookEndpointRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsResponseDeleteWebhookEndpoint, Webhooks.DeleteWebhookEndpointError>`
- **Wire**: `DELETE /webhook-endpoints/{endpoint_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpointsResponseDeleteWebhookEndpoint`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.DeleteWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.DeleteWebhookEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `endpoint_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsResponseDeleteWebhookEndpoint` | `webhookEndpointsResponseDeleteWebhookEndpointSchema` | `src/models/webhook-endpoints-response-delete-webhook-endpoint.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getWebhookEndpoint

- **Signature**: `getWebhookEndpoint(request: Webhooks.GetWebhookEndpointRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsResponseWithId, Webhooks.GetWebhookEndpointError>`
- **Wire**: `GET /webhook-endpoints/{endpoint_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEndpointsResponseWithId`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.GetWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhookEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `endpoint_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsResponseWithId` | `webhookEndpointsResponseWithIdSchema` | `src/models/webhook-endpoints-response-with-id.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getWebhookEvent

- **Signature**: `getWebhookEvent(request: Webhooks.GetWebhookEventRequest, options?: RequestOptions): ApiPromise<WebhookEventsResponseGetWebhookEvent, Webhooks.GetWebhookEventError>`
- **Wire**: `GET /webhook-events/{webhook_event_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEventsResponseGetWebhookEvent`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.GetWebhookEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhookEventRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `webhookEventId` | `path` | `webhook_event_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEventsResponseGetWebhookEvent` | `webhookEventsResponseGetWebhookEventSchema` | `src/models/webhook-events-response-get-webhook-event.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listWebhookEndpoints

- **Signature**: `listWebhookEndpoints(options?: RequestOptions): ApiPromise<WebhookEndpointsResponse, Webhooks.ListWebhookEndpointsError>`
- **Wire**: `GET /webhook-endpoints`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEndpointsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.ListWebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsResponse` | `webhookEndpointsResponseSchema` | `src/models/webhook-endpoints-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listWebhookEvents

- **Signature**: `listWebhookEvents(request?: Webhooks.ListWebhookEventsRequest, options?: RequestOptions): ApiPromise<WebhookEventsResponse, Webhooks.ListWebhookEventsError>`
- **Wire**: `GET /webhook-events`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEventsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.ListWebhookEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhookEventsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `type` | `query` | — | `TypeListWebhookEvents` | no |
| `deliverySuccess` | `query` | `delivery_success` | `boolean` | no |
| `limit` | `query` | — | `number` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListWebhookEvents` | `typeListWebhookEventsSchema` | `src/models/type-list-webhook-events.ts` |
| `WebhookEventsResponse` | `webhookEventsResponseSchema` | `src/models/webhook-events-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### resendWebhookEvent

- **Signature**: `resendWebhookEvent(request: Webhooks.ResendWebhookEventRequest, options?: RequestOptions): ApiPromise<WebhookEventsResendResponse, Webhooks.ResendWebhookEventError>`
- **Wire**: `POST /webhook-events/{webhook_event_id}/resend`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEventsResendResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.ResendWebhookEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [409] `ReturnCode` · `"returnCode5"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ResendWebhookEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `webhookEventId` | `path` | `webhook_event_id` | `string` | yes |
| `body` | `body` | — | `WebhookEventsResendRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEventsResendRequest` | `webhookEventsResendRequestSchema` | `src/models/webhook-events-resend-request.ts` |
| `WebhookEventsResendResponse` | `webhookEventsResendResponseSchema` | `src/models/webhook-events-resend-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### rollWebhookSecret

- **Signature**: `rollWebhookSecret(request: Webhooks.RollWebhookSecretRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsRollSecretResponse, Webhooks.RollWebhookSecretError>`
- **Wire**: `POST /webhook-endpoints/{endpoint_id}/roll-secret`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpointsRollSecretResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.RollWebhookSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [404] `ReturnCode` · `"returnCode5"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.RollWebhookSecretRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `endpoint_id` | `string` | yes |
| `body` | `body` | — | `WebhookEndpointsRollSecretRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsRollSecretRequest` | `webhookEndpointsRollSecretRequestSchema` | `src/models/webhook-endpoints-roll-secret-request.ts` |
| `WebhookEndpointsRollSecretResponse` | `webhookEndpointsRollSecretResponseSchema` | `src/models/webhook-endpoints-roll-secret-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### sendTestWebhook

- **Signature**: `sendTestWebhook(request: Webhooks.SendTestWebhookRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsTestResponse, Webhooks.SendTestWebhookError>`
- **Wire**: `POST /webhook-endpoints/{endpoint_id}/test`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpointsTestResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.SendTestWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [404] `ReturnCode` · `"returnCode5"` [409] `ReturnCode` · `"returnCode6"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.SendTestWebhookRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `endpoint_id` | `string` | yes |
| `body` | `body` | — | `WebhookEndpointsTestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsTestRequest` | `webhookEndpointsTestRequestSchema` | `src/models/webhook-endpoints-test-request.ts` |
| `WebhookEndpointsTestResponse` | `webhookEndpointsTestResponseSchema` | `src/models/webhook-endpoints-test-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### updateWebhookEndpoint

- **Signature**: `updateWebhookEndpoint(request: Webhooks.UpdateWebhookEndpointRequest, options?: RequestOptions): ApiPromise<WebhookEndpointsResponseWithId, Webhooks.UpdateWebhookEndpointError>`
- **Wire**: `PATCH /webhook-endpoints/{endpoint_id}`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpointsResponseWithId`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Webhooks.UpdateWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [404] `ReturnCode` · `"returnCode5"` [409] `ReturnCode` · `"returnCode6"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.UpdateWebhookEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `endpoint_id` | `string` | yes |
| `body` | `body` | — | `WebhookEndpointsRequestUpdateWebhookEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointsRequestUpdateWebhookEndpoint` | `webhookEndpointsRequestUpdateWebhookEndpointSchema` | `src/models/webhook-endpoints-request-update-webhook-endpoint.ts` |
| `WebhookEndpointsResponseWithId` | `webhookEndpointsResponseWithIdSchema` | `src/models/webhook-endpoints-response-with-id.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

