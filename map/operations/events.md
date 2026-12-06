<!-- Generated file — do not edit; regenerated with the SDK. -->

# Events — operations

Accessor: `client.events` · Source: `src/resources/events.ts` · 12 operations · Request and error types: namespace `Events`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agilis-dating`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelEvent

- **Signature**: `cancelEvent(request: Events.CancelEventRequest, options?: RequestOptions): ApiPromise<EventsCancelResponse, Events.CancelEventError>`
- **Wire**: `POST /events/{event_id}/cancel`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventsCancelResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.CancelEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [404] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.CancelEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |
| `dryRun` | `query` | `dry_run` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventsCancelResponse` | `eventsCancelResponseSchema` | `src/models/events-cancel-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### deleteEvent

- **Signature**: `deleteEvent(request: Events.DeleteEventRequest, options?: RequestOptions): ApiPromise<EventsResponseDeleteEvent, Events.DeleteEventError>`
- **Wire**: `DELETE /events/{event_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventsResponseDeleteEvent`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.DeleteEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [404] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.DeleteEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |
| `dryRun` | `query` | `dry_run` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventsResponseDeleteEvent` | `eventsResponseDeleteEventSchema` | `src/models/events-response-delete-event.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### editEvent

- **Signature**: `editEvent(request: Events.EditEventRequest, options?: RequestOptions): ApiPromise<EventsResponseEditEvent, Events.EditEventError>`
- **Wire**: `PATCH /events/{event_id}`
- **Auth**: `apiKey`
- **Request body**: `multipart/form-data` — every field marked `form`. `image` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventsResponseEditEvent`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.EditEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.EditEventRequest` (19):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |
| `title` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `url` | `form` | — | `string` | no |
| `advertisedName` | `form` | `advertised_name` | `string` | no |
| `venueName` | `form` | `venue_name` | `string` | no |
| `address` | `form` | — | `string` | no |
| `city` | `form` | — | `string` | no |
| `countryCode` | `form` | `country_code` | `string` | no |
| `location` | `form` | — | `string` | no |
| `priceMin` | `form` | `price_min` | `string` | no |
| `priceMax` | `form` | `price_max` | `string` | no |
| `currency` | `form` | — | `string` | no |
| `image` | `form` | — | `FileInput` | no |
| `previewToken` | `form` | `preview_token` | `string` | no |
| `sourceEventId` | `form` | `source_event_id` | `string` | no |
| `cropX` | `form` | `crop[x]` | `number` | no |
| `cropY` | `form` | `crop[y]` | `number` | no |
| `cropW` | `form` | `crop[w]` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventsResponseEditEvent` | `eventsResponseEditEventSchema` | `src/models/events-response-edit-event.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getEvent

- **Signature**: `getEvent(request: Events.GetEventRequest, options?: RequestOptions): ApiPromise<Event, Events.GetEventError>`
- **Wire**: `GET /events/{event_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Event`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.GetEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [404] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.GetEventRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Event` | `eventSchema` | `src/models/event.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getEventAnalytics

- **Signature**: `getEventAnalytics(request: Events.GetEventAnalyticsRequest, options?: RequestOptions): ApiPromise<EventsAnalyticsResponse, Events.GetEventAnalyticsError>`
- **Wire**: `GET /events/{event_id}/analytics`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventsAnalyticsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.GetEventAnalyticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.GetEventAnalyticsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |
| `interval` | `query` | — | `Interval` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `EventsAnalyticsResponse` | `eventsAnalyticsResponseSchema` | `src/models/events-analytics-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getEventConfig

- **Signature**: `getEventConfig(options?: RequestOptions): ApiPromise<EventConfigResponse, Events.GetEventConfigError>`
- **Wire**: `GET /event-config`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventConfigResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.GetEventConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `EventConfigResponse` | `eventConfigResponseSchema` | `src/models/event-config-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listEventCategories

- **Signature**: `listEventCategories(options?: RequestOptions): ApiPromise<EventCategoriesResponse, Events.ListEventCategoriesError>`
- **Wire**: `GET /event-categories`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventCategoriesResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.ListEventCategoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `EventCategoriesResponse` | `eventCategoriesResponseSchema` | `src/models/event-categories-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listEventCurrencies

- **Signature**: `listEventCurrencies(options?: RequestOptions): ApiPromise<EventCurrenciesResponse, Events.ListEventCurrenciesError>`
- **Wire**: `GET /event-currencies`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventCurrenciesResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.ListEventCurrenciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `EventCurrenciesResponse` | `eventCurrenciesResponseSchema` | `src/models/event-currencies-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listEvents

- **Signature**: `listEvents(request: Events.ListEventsRequest, options?: RequestOptions): ApiPromise<EventsResponseListEvents, Events.ListEventsError>`
- **Wire**: `GET /events`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventsResponseListEvents`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.ListEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.ListEventsRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `environment` | `query` | — | `EnvironmentListEvents` | yes |
| `limit` | `query` | — | `number` | no |
| `cursor` | `query` | — | `string` | no |
| `eventStatus` | `query` | `event_status` | `EventStatus` | no |
| `ownerUserId` | `query` | `owner_user_id` | `number` | no |
| `createdAfter` | `query` | `created_after` | `Date` (date-time) | no |
| `createdBefore` | `query` | `created_before` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnvironmentListEvents` | `environmentListEventsSchema` | `src/models/environment-list-events.ts` |
| `EventStatus` | `eventStatusSchema` | `src/models/event-status.ts` |
| `EventsResponseListEvents` | `eventsResponseListEventsSchema` | `src/models/events-response-list-events.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### previewEvent

- **Signature**: `previewEvent(request: Events.PreviewEventRequest, options?: RequestOptions): ApiPromise<EventsPreviewResponse, Events.PreviewEventError>`
- **Wire**: `POST /events/preview`
- **Auth**: `apiKey`
- **Request body**: `multipart/form-data` — every field marked `form`. `image` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventsPreviewResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.PreviewEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.PreviewEventRequest` (19):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `title` | `form` | — | `string` | yes |
| `description` | `form` | — | `string` | yes |
| `venueName` | `form` | `venue_name` | `string` | yes |
| `address` | `form` | — | `string` | yes |
| `city` | `form` | — | `string` | yes |
| `countryCode` | `form` | `country_code` | `string` | yes |
| `location` | `form` | — | `number[]` | yes |
| `startsAt` | `form` | `starts_at` | `Date` (date-time) | yes |
| `endsAt` | `form` | `ends_at` | `Date` (date-time) | yes |
| `url` | `form` | — | `string` | yes |
| `environment` | `form` | — | `Environment` | yes |
| `advertisedName` | `form` | `advertised_name` | `string` | no |
| `priceMin` | `form` | `price_min` | `number` | no |
| `priceMax` | `form` | `price_max` | `number` | no |
| `currency` | `form` | — | `string` | no |
| `image` | `form` | — | `FileInput` | no |
| `cropX` | `form` | `crop[x]` | `number` | no |
| `cropY` | `form` | `crop[y]` | `number` | no |
| `cropW` | `form` | `crop[w]` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Environment` | `environmentSchema` | `src/models/environment.ts` |
| `EventsPreviewResponse` | `eventsPreviewResponseSchema` | `src/models/events-preview-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### publishEvent

- **Signature**: `publishEvent(request: Events.PublishEventRequest, options?: RequestOptions): ApiPromise<EventsResponse, Events.PublishEventError>`
- **Wire**: `POST /events`
- **Auth**: `apiKey`
- **Request body**: `multipart/form-data` — every field marked `form`. `image` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **Returns**: `EventsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.PublishEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [409] `ReturnCode` · `"returnCode5"` [422] `ReturnCode` · `"returnCode6"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.PublishEventRequest` (24):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dryRun` | `query` | `dry_run` | `boolean` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `title` | `form` | — | `string` | yes |
| `description` | `form` | — | `string` | yes |
| `venueName` | `form` | `venue_name` | `string` | yes |
| `address` | `form` | — | `string` | yes |
| `city` | `form` | — | `string` | yes |
| `countryCode` | `form` | `country_code` | `string` | yes |
| `location` | `form` | — | `number[]` | yes |
| `startsAt` | `form` | `starts_at` | `Date` (date-time) | yes |
| `endsAt` | `form` | `ends_at` | `Date` (date-time) | yes |
| `url` | `form` | — | `string` | yes |
| `paymentMethod` | `form` | `payment_method` | `PaymentMethod` | yes |
| `environment` | `form` | — | `EnvironmentPublishEvent` | yes |
| `advertisedName` | `form` | `advertised_name` | `string` | no |
| `priceMin` | `form` | `price_min` | `number` | no |
| `priceMax` | `form` | `price_max` | `number` | no |
| `currency` | `form` | — | `string` | no |
| `image` | `form` | — | `FileInput` | no |
| `previewToken` | `form` | `preview_token` | `string` | no |
| `sourceEventId` | `form` | `source_event_id` | `number` | no |
| `cropX` | `form` | `crop[x]` | `number` | no |
| `cropY` | `form` | `crop[y]` | `number` | no |
| `cropW` | `form` | `crop[w]` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentMethod` | `paymentMethodSchema` | `src/models/payment-method.ts` |
| `EnvironmentPublishEvent` | `environmentPublishEventSchema` | `src/models/environment-publish-event.ts` |
| `EventsResponse` | `eventsResponseSchema` | `src/models/events-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### rescheduleEvent

- **Signature**: `rescheduleEvent(request: Events.RescheduleEventRequest, options?: RequestOptions): ApiPromise<EventsRescheduleResponse, Events.RescheduleEventError>`
- **Wire**: `POST /events/{event_id}/reschedule`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventsRescheduleResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Events.RescheduleEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [404] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.RescheduleEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `number` | yes |
| `body` | `body` | — | `EventsRescheduleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventsRescheduleRequest` | `eventsRescheduleRequestSchema` | `src/models/events-reschedule-request.ts` |
| `EventsRescheduleResponse` | `eventsRescheduleResponseSchema` | `src/models/events-reschedule-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

