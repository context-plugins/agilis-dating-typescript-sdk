# Reference

> Source: [AgilisDatingClient](src/client.ts)

## Events

> Source: [Events](src/resources/events.ts)

<details>
<summary><code>cancelEvent(request: Events.CancelEventRequest, options?: RequestOptions): ApiPromise&lt;EventsCancelResponse, Events.CancelEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a published event. **Irreversible, and the listing fee is not refunded.** Within a few minutes the app marks it cancelled and every open or accepted invitation to it is cancelled. **You are responsible for informing everyone who booked through your own booking system**; Agilis may notify its members but does not guarantee it. Please cancel rather than leaving a listing up for an event that is not running, so nobody turns up to a closed door. No request body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.cancelEvent({ eventId: 1 });
  // TODO: Handle 'response' of type EventsCancelResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.CancelEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.cancelEvent({ eventId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsCancelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |
| <code>dryRun?</code> | <code>boolean</code> | Optional. `true` checks that the event can be cancelled and answers `dry_run: true`. Nothing changes. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.cancelEvent(request)`

- **OnSuccess**: <code>[EventsCancelResponse](src/models/events-cancel-response.ts)</code>
- **OnError**: throws <code>[Events.CancelEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.cancelEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsCancelResponse, Events.CancelEventError&gt;</code>, with `result.value` of type <code>[EventsCancelResponse](src/models/events-cancel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEvent(request: Events.DeleteEventRequest, options?: RequestOptions): ApiPromise&lt;EventsResponseDeleteEvent, Events.DeleteEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an event that no member has interacted with yet, for example one published by mistake. Once any member has marked themselves as going, invited someone, or opened your booking page, the event can no longer be deleted: cancel it instead, so those members are told. Deleting does not return the listing fee.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.deleteEvent({ eventId: 1 });
  // TODO: Handle 'response' of type EventsResponseDeleteEvent
} catch (err) {
  // TODO: Handle 'err' of type Events.DeleteEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.deleteEvent({ eventId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsResponseDeleteEvent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |
| <code>dryRun?</code> | <code>boolean</code> | Optional. `true` checks that the event can be deleted and answers `dry_run: true` (or `E5` if members have interacted). Nothing changes. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.deleteEvent(request)`

- **OnSuccess**: <code>[EventsResponseDeleteEvent](src/models/events-response-delete-event.ts)</code>
- **OnError**: throws <code>[Events.DeleteEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.deleteEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsResponseDeleteEvent, Events.DeleteEventError&gt;</code>, with `result.value` of type <code>[EventsResponseDeleteEvent](src/models/events-response-delete-event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>editEvent(request: Events.EditEventRequest, options?: RequestOptions): ApiPromise&lt;EventsResponseEditEvent, Events.EditEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes a published event, **free of charge**. Send only the fields to change. Editable: title, description, booking page, ticket price, venue and image. **Not dates** — use Reschedule. A wording change re-determines the category, which the response returns; preview first if you want to see it. A new image goes through the same checks as on publish and is stored at new URLs (invitations already sent keep the picture they were sent with). Members see the change within a few minutes. When uploading a file, send the request as `POST` with the header `X-HTTP-Method-Override: PATCH`, because file uploads need a POST body. **You remain responsible for telling everyone who booked through your own booking system** about any change; Agilis may notify its members but does not guarantee it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.editEvent({ eventId: 1 });
  // TODO: Handle 'response' of type EventsResponseEditEvent
} catch (err) {
  // TODO: Handle 'err' of type Events.EditEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.editEvent({ eventId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsResponseEditEvent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |
| <code>title?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>description?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>url?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>advertisedName?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>venueName?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>address?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>city?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>countryCode?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>location?</code> | <code>string</code> | Same rules as on publish. Changing the venue tells members who are going that the venue changed. Send `advertised_name` empty to go back to your trading name. Changing only the name does not change the category and notifies nobody. |
| <code>priceMin?</code> | <code>string</code> | A price change must send all three (all blank to show no price). |
| <code>priceMax?</code> | <code>string</code> | A price change must send all three (all blank to show no price). |
| <code>currency?</code> | <code>string</code> | A price change must send all three (all blank to show no price). |
| <code>image?</code> | <code>FileInput</code> | A replacement picture. Same rules as on publish; moderated. |
| <code>previewToken?</code> | <code>string</code> | Alternatives to `image`, as on publish. |
| <code>sourceEventId?</code> | <code>string</code> | Alternatives to `image`, as on publish. |
| <code>cropX?</code> | <code>number</code> | On its own: re-frame the existing image from the stored original, with no re-upload. With `image`: the area of the new picture. |
| <code>cropY?</code> | <code>number</code> | On its own: re-frame the existing image from the stored original, with no re-upload. With `image`: the area of the new picture. |
| <code>cropW?</code> | <code>number</code> | On its own: re-frame the existing image from the stored original, with no re-upload. With `image`: the area of the new picture. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.editEvent(request)`

- **OnSuccess**: <code>[EventsResponseEditEvent](src/models/events-response-edit-event.ts)</code>
- **OnError**: throws <code>[Events.EditEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.editEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsResponseEditEvent, Events.EditEventError&gt;</code>, with `result.value` of type <code>[EventsResponseEditEvent](src/models/events-response-edit-event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvent(request: Events.GetEventRequest, options?: RequestOptions): ApiPromise&lt;Event, Events.GetEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One event: the same fields as the list, plus what it cost (`listing_price`, `billing_currency`, `invoice_id`), whether you may change it (`can_manage`, `can_delete`), whether members have interacted with it, the stored image's size and crop (`image_master`), and its `history`: every action taken on it, by whom and when.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.getEvent({ eventId: 1 });
  // TODO: Handle 'response' of type Event
} catch (err) {
  // TODO: Handle 'err' of type Events.GetEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.getEvent({ eventId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Event
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.getEvent(request)`

- **OnSuccess**: <code>[Event](src/models/event.ts)</code>
- **OnError**: throws <code>[Events.GetEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.getEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Event, Events.GetEventError&gt;</code>, with `result.value` of type <code>[Event](src/models/event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventAnalytics(request: Events.GetEventAnalyticsRequest, options?: RequestOptions): ApiPromise&lt;EventsAnalyticsResponse, Events.GetEventAnalyticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns engagement for one event over the requested interval. Figures are refreshed every few minutes; `as_of` says when, and is `null` until the first member interaction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.getEventAnalytics({ eventId: 1, interval: Interval._24H });
  // TODO: Handle 'response' of type EventsAnalyticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.GetEventAnalyticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.getEventAnalytics({ eventId: 1, interval: Interval._24H }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsAnalyticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |
| <code>interval</code> | <code>[Interval](src/models/interval.ts)</code> | One of `24h`, `7d`, `30d`, `60d`, `90d` or `all`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.getEventAnalytics(request)`

- **OnSuccess**: <code>[EventsAnalyticsResponse](src/models/events-analytics-response.ts)</code>
- **OnError**: throws <code>[Events.GetEventAnalyticsError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.getEventAnalytics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsAnalyticsResponse, Events.GetEventAnalyticsError&gt;</code>, with `result.value` of type <code>[EventsAnalyticsResponse](src/models/events-analytics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventConfig(options?: RequestOptions): ApiPromise&lt;EventConfigResponse, Events.GetEventConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

What publishing costs, your own balance (the API key owner's, which pays for what you publish) and the Organisation total, whether LIVE publishing is open, the accepted currencies and the image limits. Useful before a publish, or to show the fee in your own system. `listing_fee` is £10 converted at the day's European Central Bank reference rate into your organisation's billing currency (`currency`); `exchange_rate_per_gbp` is the rate used and `exchange_rate_date` its date (`1` and `null` for GBP). All three are `null` when your billing currency cannot be billed right now (see `E6` on Publish Event). `environment` is your API key's mode (`TEST` or `LIVE`), and `balance` and `organisation_balance` are the balances for that mode: **TEST and LIVE balances are separate**, so a TEST key never shows the LIVE balance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.getEventConfig();
  // TODO: Handle 'response' of type EventConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.GetEventConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.getEventConfig().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.getEventConfig()`

- **OnSuccess**: <code>[EventConfigResponse](src/models/event-config-response.ts)</code>
- **OnError**: throws <code>[Events.GetEventConfigError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.getEventConfig().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventConfigResponse, Events.GetEventConfigError&gt;</code>, with `result.value` of type <code>[EventConfigResponse](src/models/event-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventCategories(options?: RequestOptions): ApiPromise&lt;EventCategoriesResponse, Events.ListEventCategoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Agilis event categories, **for display**: for example to label an event in your own system with the category the API chose for it. It is not an input. The category of an event is determined from its title, description and venue name (see [Preview Event](https://www.agilis.dating/api-doc#previewEventSectionid)). Names are returned in the language of your `Accept-Language` header, falling back to English.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.listEventCategories();
  // TODO: Handle 'response' of type EventCategoriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.ListEventCategoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.listEventCategories().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventCategoriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.listEventCategories()`

- **OnSuccess**: <code>[EventCategoriesResponse](src/models/event-categories-response.ts)</code>
- **OnError**: throws <code>[Events.ListEventCategoriesError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.listEventCategories().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventCategoriesResponse, Events.ListEventCategoriesError&gt;</code>, with `result.value` of type <code>[EventCategoriesResponse](src/models/event-categories-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventCurrencies(options?: RequestOptions): ApiPromise&lt;EventCurrenciesResponse, Events.ListEventCurrenciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The currency codes a ticket price may be quoted in: every currency with an exchange rate on file, which is what lets the app sort events by price across currencies. Use one of these for `currency` on publish and edit. This is the currency members see on the price pill; it has no effect on what you are charged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.listEventCurrencies();
  // TODO: Handle 'response' of type EventCurrenciesResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.ListEventCurrenciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.listEventCurrencies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventCurrenciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.listEventCurrencies()`

- **OnSuccess**: <code>[EventCurrenciesResponse](src/models/event-currencies-response.ts)</code>
- **OnError**: throws <code>[Events.ListEventCurrenciesError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.listEventCurrencies().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventCurrenciesResponse, Events.ListEventCurrenciesError&gt;</code>, with `result.value` of type <code>[EventCurrenciesResponse](src/models/event-currencies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEvents(request: Events.ListEventsRequest, options?: RequestOptions): ApiPromise&lt;EventsResponseListEvents, Events.ListEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns events, newest first, with cursor pagination in the same envelope as `GET /offers`. **Who sees what:** an organisation admin's key sees every event in the organisation, whoever created it; a developer's key sees the whole organisation's events read-only; an advertiser's key sees its own. `attendees` is always a **band** (`<10`, `10-25`, `26-50`, `50+`), never an exact number: member privacy comes first, and an exact count on a small event would let attendance be inferred.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.listEvents({ environment: EnvironmentListEvents.Test });
  // TODO: Handle 'response' of type EventsResponseListEvents
} catch (err) {
  // TODO: Handle 'err' of type Events.ListEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.listEvents({ environment: EnvironmentListEvents.Test }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsResponseListEvents
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>environment</code> | <code>[EnvironmentListEvents](src/models/environment-list-events.ts)</code> | `test` or `live`. Case-insensitive. Must be your API key's own mode. |
| <code>limit?</code> | <code>number</code> | Between 1 and 100. Default `20`. |
| <code>cursor?</code> | <code>string</code> | The `next_cursor` from the previous page. |
| <code>eventStatus?</code> | <code>[EventStatus](src/models/event-status.ts)</code> | One of `upcoming`, `scheduled`, `rescheduled`, `cancelled` or `ended`. |
| <code>ownerUserId?</code> | <code>number</code> | Organisation admins: only the events created by this user. |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.listEvents(request)`

- **OnSuccess**: <code>[EventsResponseListEvents](src/models/events-response-list-events.ts)</code>
- **OnError**: throws <code>[Events.ListEventsError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.listEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsResponseListEvents, Events.ListEventsError&gt;</code>, with `result.value` of type <code>[EventsResponseListEvents](src/models/events-response-list-events.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>previewEvent(request: Events.PreviewEventRequest, options?: RequestOptions): ApiPromise&lt;EventsPreviewResponse, Events.PreviewEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows you what `POST /events` would do, **without publishing or charging**: the category your wording will get, the fee and your balance, and — if you include an image — the processed picture with its 16:9 crop applied, plus a `preview_token` that `POST /events` accepts instead of the file, so the published image is byte-for-byte the one you saw. Same fields as `POST /events`; `image` and `payment_method` are optional and no `Idempotency-Key` is needed. A rejected image returns `E2` here, before any payment. **Rate-limited** per organisation (60 previews per hour): each preview costs an image check and a classification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.previewEvent({
    title: "some example string",
    description: "some example string",
    venueName: "some example string",
    address: "some example string",
    city: "some example string",
    countryCode: "some example string",
    location: [1.5],
    startsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    url: "https://example.com",
    environment: Environment.Test,
  });
  // TODO: Handle 'response' of type EventsPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.PreviewEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .previewEvent({
    title: "some example string",
    description: "some example string",
    venueName: "some example string",
    address: "some example string",
    city: "some example string",
    countryCode: "some example string",
    location: [1.5],
    startsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    url: "https://example.com",
    environment: Environment.Test,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>title</code> | <code>string</code> | Up to 120 characters. |
| <code>description</code> | <code>string</code> | Up to 5,000 characters. |
| <code>venueName</code> | <code>string</code> | Example: `Bar Salsa`. Read, with the title and description, to determine the category. |
| <code>address</code> | <code>string</code> | Street address of the venue. |
| <code>city</code> | <code>string</code> | Example: `London` |
| <code>countryCode</code> | <code>string</code> | ISO 3166-1 alpha-2. Example: `GB` (not UK). |
| <code>location</code> | <code>number[]</code> | Latitude first, then longitude, of the venue. Example: `51.5133`, `-0.1300`. **Coordinates are required and an address is not a substitute.** Every member sees how far the venue is from them, and that distance orders the list and drives the radius filter. `address` and `city` are shown to members but are never converted to coordinates on our side. |
| <code>startsAt</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. Must be in the future and no more than 5 years ahead. Example: `2027-10-16T18:30:00Z` |
| <code>endsAt</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. Must be after `starts_at`. |
| <code>url</code> | <code>string</code> | **Required.** The http(s) address of your own booking page. Members tap through to it to book; Agilis does not sell tickets. An event cannot be published without one. |
| <code>environment</code> | <code>[Environment](src/models/environment.ts)</code> | `TEST` or `LIVE`. Must be your API key's own mode (HTTP 403 otherwise). Decides whether `balance_after` subtracts the fee; `balance` is the balance for that mode. |
| <code>advertisedName?</code> | <code>string</code> | The business name members see as “Listed by …” instead of your trading name. Up to 100 characters; must not start with http://, https:// or www.; no HTML or line breaks. Omit or send empty to show your trading name. You must be authorised by the business you name. |
| <code>priceMin?</code> | <code>number</code> | Ticket price, shown to members. Omit both to show no price (such events sort after priced ones when members sort by price). Send `0` for both to mark the event as free. Send the same value twice for a single price. |
| <code>priceMax?</code> | <code>number</code> | Ticket price, shown to members. Omit both to show no price (such events sort after priced ones when members sort by price). Send `0` for both to mark the event as free. Send the same value twice for a single price. |
| <code>currency?</code> | <code>string</code> | Currency of the ticket price, one of [`GET /event-currencies`](https://www.agilis.dating/api-doc#eventCurrenciesSectionid). Required whenever a price is supplied. It describes the ticket price only and has no effect on what you are charged. |
| <code>image?</code> | <code>FileInput</code> | JPG or PNG, detected from the file's content (not its name), up to **10 MB**, at least **1280 × 720** pixels. Members see events at 16:9: the image is scaled to fill a 16:9 frame with its centre kept and the overflow trimmed (a *centred cover crop*), never stretched or letterboxed. Pass `crop[x]`, `crop[y]`, `crop[w]` to choose the area yourself. If the area would be below 1280 × 720 the image is rejected rather than enlarged. Every image is decoded and re-encoded (so only a fresh copy is stored, with EXIF data including GPS removed), content-moderated, and scanned. Use `POST /events/preview` to see the result before paying. |
| <code>cropX?</code> | <code>number</code> | With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9 area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop. |
| <code>cropY?</code> | <code>number</code> | With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9 area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop. |
| <code>cropW?</code> | <code>number</code> | With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9 area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.previewEvent(request)`

- **OnSuccess**: <code>[EventsPreviewResponse](src/models/events-preview-response.ts)</code>
- **OnError**: throws <code>[Events.PreviewEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.previewEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsPreviewResponse, Events.PreviewEventError&gt;</code>, with `result.value` of type <code>[EventsPreviewResponse](src/models/events-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publishEvent(request: Events.PublishEventRequest, options?: RequestOptions): ApiPromise&lt;EventsResponse, Events.PublishEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes one dated event. Sent as `multipart/form-data`. Publishing costs one flat price, deducted from your balance: **£10, converted into your organisation's billing currency at the day's European Central Bank reference rate**. The charge and the event are created together: if your balance is too low, nothing is created and nothing is charged. Listings are **non-refundable** once published, including if you later cancel. A recurring class is one event per date. **There is no `category_id`:** the category is determined from your title, description and venue name and returned in the response — preview it first if you want to see it before paying.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.publishEvent({
    idempotencyKey: "some example string",
    title: "some example string",
    description: "some example string",
    venueName: "some example string",
    address: "some example string",
    city: "some example string",
    countryCode: "some example string",
    location: [1.5],
    startsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    url: "https://example.com",
    paymentMethod: PaymentMethod.B,
    environment: EnvironmentPublishEvent.Test,
  });
  // TODO: Handle 'response' of type EventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.PublishEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .publishEvent({
    idempotencyKey: "some example string",
    title: "some example string",
    description: "some example string",
    venueName: "some example string",
    address: "some example string",
    city: "some example string",
    countryCode: "some example string",
    location: [1.5],
    startsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endsAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    url: "https://example.com",
    paymentMethod: PaymentMethod.B,
    environment: EnvironmentPublishEvent.Test,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dryRun?</code> | <code>boolean</code> | Optional. `true` runs every check a real publish makes (the fields, LIVE availability, the Terms, the fee, the category, the image and its moderation, your balance and any spending limit) and gives the same answer, or the same refusal, that the publish would. On success it gives `listing_fee`, `amount_to_charge`, `category`, and `balance` and `balance_after` (your own balance before and after), marked `dry_run: true`. Nothing is created, stored or charged, and no `Idempotency-Key` is needed. |
| <code>idempotencyKey</code> | <code>string</code> | A unique value per event, for example a UUID. Retrying with the same key and the same fields returns the original response and never charges twice. |
| <code>title</code> | <code>string</code> | Up to 120 characters. |
| <code>description</code> | <code>string</code> | Up to 5,000 characters. |
| <code>venueName</code> | <code>string</code> | Example: `Bar Salsa`. Read, with the title and description, to determine the category. |
| <code>address</code> | <code>string</code> | Street address of the venue. |
| <code>city</code> | <code>string</code> | Example: `London` |
| <code>countryCode</code> | <code>string</code> | ISO 3166-1 alpha-2. Example: `GB` (not UK). |
| <code>location</code> | <code>number[]</code> | Latitude first, then longitude, of the venue. Example: `51.5133`, `-0.1300`. **Coordinates are required and an address is not a substitute.** Every member sees how far the venue is from them, and that distance orders the list and drives the radius filter. `address` and `city` are shown to members but are never converted to coordinates on our side. |
| <code>startsAt</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. Must be in the future and no more than 5 years ahead. Example: `2027-10-16T18:30:00Z` |
| <code>endsAt</code> | <code>Date</code> (date-time) | ISO 8601, UTC only. Must be after `starts_at`. |
| <code>url</code> | <code>string</code> | **Required.** The http(s) address of your own booking page. Members tap through to it to book; Agilis does not sell tickets. An event cannot be published without one. |
| <code>paymentMethod</code> | <code>[PaymentMethod](src/models/payment-method.ts)</code> | `B` — pay from your balance. Payment by Stripe link is not available for events. |
| <code>environment</code> | <code>[EnvironmentPublishEvent](src/models/environment-publish-event.ts)</code> | `TEST` or `LIVE`. Must be your API key's own mode: a `pk_live_` key publishes LIVE events only, a `pk_test_` key TEST events only (HTTP 403 otherwise). A TEST event is validated, classified and moderated in full, including the balance check against your TEST balance, but is never charged, never invoiced and never shown to members. |
| <code>advertisedName?</code> | <code>string</code> | The business name members see as “Listed by …” instead of your trading name. Up to 100 characters; must not start with http://, https:// or www.; no HTML or line breaks. Omit or send empty to show your trading name. You must be authorised by the business you name. |
| <code>priceMin?</code> | <code>number</code> | Ticket price, shown to members. Omit both to show no price (such events sort after priced ones when members sort by price). Send `0` for both to mark the event as free. Send the same value twice for a single price. |
| <code>priceMax?</code> | <code>number</code> | Ticket price, shown to members. Omit both to show no price (such events sort after priced ones when members sort by price). Send `0` for both to mark the event as free. Send the same value twice for a single price. |
| <code>currency?</code> | <code>string</code> | Currency of the ticket price, one of [`GET /event-currencies`](https://www.agilis.dating/api-doc#eventCurrenciesSectionid). Required whenever a price is supplied. It describes the ticket price only and has no effect on what you are charged. |
| <code>image?</code> | <code>FileInput</code> | JPG or PNG, detected from the file's content (not its name), up to **10 MB**, at least **1280 × 720** pixels. Members see events at 16:9: the image is scaled to fill a 16:9 frame with its centre kept and the overflow trimmed (a *centred cover crop*), never stretched or letterboxed. Pass `crop[x]`, `crop[y]`, `crop[w]` to choose the area yourself. If the area would be below 1280 × 720 the image is rejected rather than enlarged. Every image is decoded and re-encoded (so only a fresh copy is stored, with EXIF data including GPS removed), content-moderated, and scanned. Use `POST /events/preview` to see the result before paying. |
| <code>previewToken?</code> | <code>string</code> | From `POST /events/preview`. Publishes exactly the image you previewed, with the crop you saw. Single-use. |
| <code>sourceEventId?</code> | <code>number</code> | Reuse the image of one of your organisation's existing events, for example last week's class. The image is copied to the new event (not shared). Send `crop[]` on a later `PATCH` to re-frame it. |
| <code>cropX?</code> | <code>number</code> | With `image` only: the 16:9 area to use. See Preview Event. |
| <code>cropY?</code> | <code>number</code> | With `image` only: the 16:9 area to use. See Preview Event. |
| <code>cropW?</code> | <code>number</code> | With `image` only: the 16:9 area to use. See Preview Event. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.publishEvent(request)`

- **OnSuccess**: <code>[EventsResponse](src/models/events-response.ts)</code>
- **OnError**: throws <code>[Events.PublishEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.publishEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsResponse, Events.PublishEventError&gt;</code>, with `result.value` of type <code>[EventsResponse](src/models/events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rescheduleEvent(request: Events.RescheduleEventRequest, options?: RequestOptions): ApiPromise&lt;EventsRescheduleResponse, Events.RescheduleEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves a published event to a new date, at no charge. Within a few minutes the app shows the new date, and anyone who had accepted an invitation to the event is asked to confirm again, because nobody has agreed to the new date yet. **You are responsible for informing everyone who booked through your own booking system** of the change and the reason for it; Agilis may notify its members but does not guarantee it, and is not responsible for communication about your event. Use this rather than cancelling and publishing again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.rescheduleEvent({
    eventId: 1,
    body: {
      startsAt: new Date(Date.UTC(2027, 9, 23, 18, 30, 0)),
      endsAt: new Date(Date.UTC(2027, 9, 23, 23, 0, 0)),
    },
  });
  // TODO: Handle 'response' of type EventsRescheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.RescheduleEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .rescheduleEvent({
    eventId: 1,
    body: {
      startsAt: new Date(Date.UTC(2027, 9, 23, 18, 30, 0)),
      endsAt: new Date(Date.UTC(2027, 9, 23, 23, 0, 0)),
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventsRescheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>number</code> | Path parameter. Example: `3104` |
| <code>body</code> | <code>[EventsRescheduleRequest](src/models/events-reschedule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.rescheduleEvent(request)`

- **OnSuccess**: <code>[EventsRescheduleResponse](src/models/events-reschedule-response.ts)</code>
- **OnError**: throws <code>[Events.RescheduleEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.rescheduleEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventsRescheduleResponse, Events.RescheduleEventError&gt;</code>, with `result.value` of type <code>[EventsRescheduleResponse](src/models/events-reschedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Offers

> Source: [Offers](src/resources/offers.ts)

<details>
<summary><code>addTestFunds(options?: RequestOptions): ApiPromise&lt;BalanceTestFundsResponse, Offers.AddTestFundsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**TEST keys only.** Adds free test funds to your own TEST balance (the API key owner's) and to your organisation's, so you can create TEST offers and publish TEST events without a card. Nothing is charged, no invoice is raised, and a LIVE balance never changes. There is no request body and no limit on how often you call it.

**A fixed amount in your billing currency**, the same every time and never converted: GBP, EUR, USD and CHF **100**; CAD, AUD and NZD **200**; PLN and AED **500**; DKK, NOK and SEK **1,000**; MXN **2,000**. Any other billing currency: **100**.

A LIVE key is refused with HTTP 403 and nothing changes: LIVE balances are topped up in the Ad Portal. The addition is sent as a `balance.topped_up` webhook event in TEST mode, and is listed on the Ad Portal's API activity page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.addTestFunds();
  // TODO: Handle 'response' of type BalanceTestFundsResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.AddTestFundsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.addTestFunds().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BalanceTestFundsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.addTestFunds()`

- **OnSuccess**: <code>[BalanceTestFundsResponse](src/models/balance-test-funds-response.ts)</code>
- **OnError**: throws <code>[Offers.AddTestFundsError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.addTestFunds().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BalanceTestFundsResponse, Offers.AddTestFundsError&gt;</code>, with `result.value` of type <code>[BalanceTestFundsResponse](src/models/balance-test-funds-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOffer(request: Offers.CreateOfferRequest, options?: RequestOptions): ApiPromise&lt;OffersResponse, Offers.CreateOfferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new offer for the authenticated advertiser. The request is sent as `multipart/form-data` with the offer image supplied as a binary file stream. The image is checked by automated content moderation before the offer is created: if it fails, nothing is created and nothing is charged.

**Paying by Stripe link** (`payment_method=E`): the offer is created in **Awaiting Payment** and the response carries a `payment_url`. Stripe's `checkout.session.completed` webhook activates it: **Active** if its start has passed, **Scheduled** if not. An organisation registered in the UK pays VAT at 20% on top, as a separate line on the Stripe page. Stripe will not take a card payment below its minimum for the currency (for example £0.30, US$0.50 or €0.50): such an offer is refused with `E1`.

**Paying from balance** (`payment_method=B`): the offer's price is deducted at once, from the balance of the offer's own mode (TEST and LIVE balances are separate). Compare your balance with `estimated_cost` from the price estimate, never `price_estimate`.

There is no `currency` parameter: every offer is priced and charged in your organisation's billing currency, named in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.createOffer({
    idempotencyKey: "some example string",
    categoryId: 1,
    title: "some example string",
    description: "some example string",
    pushNotificationTitle: "some example string",
    pushNotificationMessage: "some example string",
    url: "https://example.com",
    image: new Uint8Array(),
    location: [1.5],
    radius: 1,
    startDatetime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    expiryDatetime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    paymentMethod: PaymentMethodAgilisAdvertisingRestApiOffers.E,
    environment: EnvironmentCreateOffer.Test,
  });
  // TODO: Handle 'response' of type OffersResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.CreateOfferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers
  .createOffer({
    idempotencyKey: "some example string",
    categoryId: 1,
    title: "some example string",
    description: "some example string",
    pushNotificationTitle: "some example string",
    pushNotificationMessage: "some example string",
    url: "https://example.com",
    image: new Uint8Array(),
    location: [1.5],
    radius: 1,
    startDatetime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    expiryDatetime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    paymentMethod: PaymentMethodAgilisAdvertisingRestApiOffers.E,
    environment: EnvironmentCreateOffer.Test,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dryRun?</code> | <code>boolean</code> | Optional. `true` runs every check a real create makes, image moderation included, and gives the same answer, or the same refusal, that the create would. On success it says what the offer would cost and how it would be paid (`price`, `matching_members`, and `balance` and `balance_after`, your own balance before and after, or `card_amount`), marked `dry_run: true`. Nothing is created, stored or charged, and no `Idempotency-Key` is needed. |
| <code>idempotencyKey</code> | <code>string</code> | A unique value you generate per offer (for example a UUID v4). Replaying the same key safely retries the request without creating a duplicate offer or a second Stripe payment; the original response, including any `payment_url`, is returned verbatim. Missing: HTTP 400 / `E1`. |
| <code>categoryId</code> | <code>number</code> | A valid category ID from the Category List API. Example: `1` |
| <code>title</code> | <code>string</code> | Up to 40 characters. Example: `"20% off summer sale"` |
| <code>description</code> | <code>string</code> | Up to 500 characters. Example: `"Discount valid through July"` |
| <code>pushNotificationTitle</code> | <code>string</code> | The title of the notification sent to members who chose to get offer notifications, shown on their lock screen as you write it (it is not translated). 5 to 50 characters. Missing: `E10`; too short: `E11`; too long: `E12`; refused by content moderation: `E13`. Example: `"20% off this summer"` |
| <code>pushNotificationMessage</code> | <code>string</code> | The notification's message, under the title. 5 to 150 characters; phones cut it at about 100, so keep it short. Same return codes as `push_notification_title`. Example: `"Show this at the till for 20% off everything until the end of July."` |
| <code>url</code> | <code>string</code> | Your offer page. Example: `"https://advertiseroffer.com"` |
| <code>image</code> | <code>FileInput</code> | JPG, PNG or GIF, maximum 5 MB, sent as a binary file stream. Recommended size: `1080x1080px` |
| <code>location</code> | <code>number[]</code> | Latitude and longitude as two values. Example: `[51.5074, -0.1278]` |
| <code>radius</code> | <code>number</code> | Radius in miles, minimum 5, maximum 30. Example: `10` |
| <code>startDatetime</code> | <code>Date</code> (date-time) | ISO 8601, UTC. Now or later: a start more than 60 seconds before now (UTC) is refused with `E1`. Example: `"2027-07-10T08:00:00Z"` |
| <code>expiryDatetime</code> | <code>Date</code> (date-time) | ISO 8601, UTC; at least 60 seconds after `start_datetime`. Example: `"2027-07-12T20:30:00Z"` |
| <code>paymentMethod</code> | <code>[PaymentMethodAgilisAdvertisingRestApiOffers](src/models/payment-method-agilis-advertising-rest-api-offers.ts)</code> | `E` = Stripe payment link by email; `B` = deduct from your own balance: the balance of the person who owns the API key, in the offer's mode (TEST and LIVE balances are separate). The Organisation balance in the Ad Portal is everyone's balances added together, not a shared wallet. For `E`, an organisation registered in the UK is charged VAT at 20% on top, as a separate line on the Stripe payment page. The offer's price and balance stay net of VAT. |
| <code>environment</code> | <code>[EnvironmentCreateOffer](src/models/environment-create-offer.ts)</code> | `TEST` or `LIVE`, in capitals. Must be your API key's own mode: a `pk_live_` key creates LIVE offers only, a `pk_test_` key TEST offers only. |
| <code>termsAndConditions?</code> | <code>string</code> | Up to 500 characters. Example: `"Valid online only."` |
| <code>advertisedName?</code> | <code>string</code> | The business name members see on the offer instead of your organisation's trading name — for example when an agency advertises for a client. Up to 100 characters; must not start with http://, https:// or www.; no HTML or line breaks. Omit or send empty to show your trading name. You must be authorised by the business you name. Invoices and analytics stay in your organisation's name. Example: `"Brighton Bakehouse"` |
| <code>buttonPreset?</code> | <code>[ButtonPreset](src/models/button-preset.ts)</code> | The words on the offer's button in the Agilis apps and web app: `claim_offer` (Claim Offer, the default when omitted or empty), `visit_website` (Visit our website), `install_app` (Install our app), `book_now` (Book now), `get_directions` (Get directions) or `custom` (your own words, in `button_text`). Ready-made texts are shown in each member's app language. Whatever the text, the button opens your `url`. Any other value: `E14`. Example: `"book_now"` |
| <code>buttonText?</code> | <code>string</code> | Your own button text: required when `button_preset` is `custom`, ignored otherwise. Plain text on one line, 1 to 20 characters after trimming, shown exactly as you write it in every language (it is not translated). Missing, empty, with a line break or with HTML: `E15`; over 20 characters: `E16`. Example: `"Show this at the bar"` |
| <code>gender?</code> | <code>[GenderAll](src/models/gender-all.ts)[]</code> | Target specific genders. One or more of `Male`, `Female`, `Non-binary`, `All`. Omitting the field, or including `All`, reaches every gender. Narrowing this reduces the audience and therefore the price. Example: `["Male", "Female"]` |
| <code>interests?</code> | <code>number[]</code> | Target users by interest, using ids from `GET /interests`. A user matches if they share **any** of the interests supplied. Omitting the field applies no interest filter. Narrowing this reduces the audience and therefore the price. Example: `[3, 7]` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.createOffer(request)`

- **OnSuccess**: <code>[OffersResponse](src/models/offers-response.ts)</code>
- **OnError**: throws <code>[Offers.CreateOfferError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.createOffer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersResponse, Offers.CreateOfferError&gt;</code>, with `result.value` of type <code>[OffersResponse](src/models/offers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOffer(request: Offers.DeleteOfferRequest, options?: RequestOptions): ApiPromise&lt;OffersResponseDeleteOffer, Offers.DeleteOfferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an offer belonging to the authenticated account, in your API key's mode (an offer of the other mode is not found).

**Awaiting Payment:** the offer's Stripe payment page is closed first, so it can no longer be paid. If Stripe reports that the payment has just been completed, or the page cannot be closed, nothing is deleted (`E6`, `E7` below).

**Paid offers** (Active, Scheduled or Paused): the offer's Unused Time is credited to your balance in the offer's own mode. Unused Time is the part of the scheduled period in which the offer did not run: the time from the deletion to the scheduled end, plus any time it spent paused. An offer deleted before it starts is credited in full. The credit is net of VAT and goes to your balance, never back to a card.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.deleteOffer({ offerId: 1 });
  // TODO: Handle 'response' of type OffersResponseDeleteOffer
} catch (err) {
  // TODO: Handle 'err' of type Offers.DeleteOfferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.deleteOffer({ offerId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersResponseDeleteOffer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offerId</code> | <code>number</code> | Path parameter. Example: `45` |
| <code>dryRun?</code> | <code>boolean</code> | Optional. `true` answers with what deleting would do, including the Unused Time `refund` it would credit, marked `dry_run: true`. Nothing is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.deleteOffer(request)`

- **OnSuccess**: <code>[OffersResponseDeleteOffer](src/models/offers-response-delete-offer.ts)</code>
- **OnError**: throws <code>[Offers.DeleteOfferError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.deleteOffer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersResponseDeleteOffer, Offers.DeleteOfferError&gt;</code>, with `result.value` of type <code>[OffersResponseDeleteOffer](src/models/offers-response-delete-offer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>estimateOfferPrice(request: Offers.EstimateOfferPriceRequest, options?: RequestOptions): ApiPromise&lt;OffersPriceEstimateResponse, Offers.EstimateOfferPriceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Calculates what an offer will cost before it is created: its size in Ad Units (duration in hours × the number of Agilis users it would reach) and what those units cost in money. Only active, non-banned accounts are counted. Pass the same `gender` and `interests` values you intend to create the offer with, otherwise the estimate will be higher than the amount actually charged.

`price_estimate` is a number of **Ad Units**, not money. `estimated_cost` is the **money** the offer will cost, and is the figure to compare with your balance.

There is no `currency` parameter: the estimate is always in your organisation's billing currency, named in the response's `currency` field.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.estimateOfferPrice({
    body: {
      startDatetime: new Date(Date.UTC(2027, 6, 10, 8, 0, 0)),
      endDatetime: new Date(Date.UTC(2027, 6, 12, 20, 30, 0)),
      location: [51.5074, -0.1278],
      radius: 10,
      gender: [GenderAll.Male, GenderAll.Female],
      interests: [3, 7],
    },
  });
  // TODO: Handle 'response' of type OffersPriceEstimateResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.EstimateOfferPriceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers
  .estimateOfferPrice({
    body: {
      startDatetime: new Date(Date.UTC(2027, 6, 10, 8, 0, 0)),
      endDatetime: new Date(Date.UTC(2027, 6, 12, 20, 30, 0)),
      location: [51.5074, -0.1278],
      radius: 10,
      gender: [GenderAll.Male, GenderAll.Female],
      interests: [3, 7],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersPriceEstimateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[OffersPriceEstimateRequest](src/models/offers-price-estimate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.estimateOfferPrice(request)`

- **OnSuccess**: <code>[OffersPriceEstimateResponse](src/models/offers-price-estimate-response.ts)</code>
- **OnError**: throws <code>[Offers.EstimateOfferPriceError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.estimateOfferPrice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersPriceEstimateResponse, Offers.EstimateOfferPriceError&gt;</code>, with `result.value` of type <code>[OffersPriceEstimateResponse](src/models/offers-price-estimate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOffer(request: Offers.GetOfferRequest, options?: RequestOptions): ApiPromise&lt;Offer, Offers.GetOfferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one offer, with the same fields as an item of `GET /offers`, in your API key's mode. An Org Admin's key can read any offer in the organisation; other keys read their own offers. Read only: offers cannot be edited.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.getOffer({ offerId: 1 });
  // TODO: Handle 'response' of type Offer
} catch (err) {
  // TODO: Handle 'err' of type Offers.GetOfferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.getOffer({ offerId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Offer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offerId</code> | <code>number</code> | Path parameter. Example: `45` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.getOffer(request)`

- **OnSuccess**: <code>[Offer](src/models/offer.ts)</code>
- **OnError**: throws <code>[Offers.GetOfferError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.getOffer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Offer, Offers.GetOfferError&gt;</code>, with `result.value` of type <code>[Offer](src/models/offer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOfferAnalytics(request: Offers.GetOfferAnalyticsRequest, options?: RequestOptions): ApiPromise&lt;OfferAnalytics, Offers.GetOfferAnalyticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns view and click metrics for a specific offer over the requested time interval: the totals, the same figures for each day, and who responded by age group and gender. The offer must belong to the account that owns the API key and be in the key's mode. These are the figures the Ad Portal's Analytics page shows. Agilis does not know whether a click led to a sale, a booking or a visit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.getOfferAnalytics({ offerId: 1, interval: Interval._24H });
  // TODO: Handle 'response' of type OfferAnalytics
} catch (err) {
  // TODO: Handle 'err' of type Offers.GetOfferAnalyticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.getOfferAnalytics({ offerId: 1, interval: Interval._24H }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OfferAnalytics
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offerId</code> | <code>number</code> | Path parameter. Example: `45` |
| <code>interval</code> | <code>[Interval](src/models/interval.ts)</code> | One of `24h`, `7d`, `30d`, `60d`, `90d` or `all`. The period runs back from now: `7d` is the last 7 × 24 hours. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.getOfferAnalytics(request)`

- **OnSuccess**: <code>[OfferAnalytics](src/models/offer-analytics.ts)</code>
- **OnError**: throws <code>[Offers.GetOfferAnalyticsError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.getOfferAnalytics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OfferAnalytics, Offers.GetOfferAnalyticsError&gt;</code>, with `result.value` of type <code>[OfferAnalytics](src/models/offer-analytics.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCategories(options?: RequestOptions): ApiPromise&lt;CategoriesResponse, Offers.ListCategoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all active categories available to the organisation that owns the API key. It is typically called before creating an offer, because offer creation requires a valid category ID returned by this endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.listCategories();
  // TODO: Handle 'response' of type CategoriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.ListCategoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.listCategories().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CategoriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.listCategories()`

- **OnSuccess**: <code>[CategoriesResponse](src/models/categories-response.ts)</code>
- **OnError**: throws <code>[Offers.ListCategoriesError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.listCategories().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CategoriesResponse, Offers.ListCategoriesError&gt;</code>, with `result.value` of type <code>[CategoriesResponse](src/models/categories-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInterests(options?: RequestOptions): ApiPromise&lt;InterestsResponse, Offers.ListInterestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the interests available for offer targeting. Call it before creating an offer if you intend to use the optional `interests` array, which restricts the offer to users who have selected at least one of the interests supplied.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.listInterests();
  // TODO: Handle 'response' of type InterestsResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.ListInterestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.listInterests().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InterestsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.listInterests()`

- **OnSuccess**: <code>[InterestsResponse](src/models/interests-response.ts)</code>
- **OnError**: throws <code>[Offers.ListInterestsError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.listInterests().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InterestsResponse, Offers.ListInterestsError&gt;</code>, with `result.value` of type <code>[InterestsResponse](src/models/interests-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOffers(request: Offers.ListOffersRequest, options?: RequestOptions): ApiPromise&lt;OffersResponseListOffers, Offers.ListOffersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a **paginated** list of offers created by the authenticated advertiser for the requested environment, newest first. Offers whose image was rejected by content moderation are never created, so they are not returned, and deleted offers are excluded. Page through results with `limit` and `cursor`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.listOffers({ environment: EnvironmentListOffers.Test });
  // TODO: Handle 'response' of type OffersResponseListOffers
} catch (err) {
  // TODO: Handle 'err' of type Offers.ListOffersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.listOffers({ environment: EnvironmentListOffers.Test }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersResponseListOffers
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>environment</code> | <code>[EnvironmentListOffers](src/models/environment-list-offers.ts)</code> | `test` or `live` (case-insensitive). Must be your API key's own mode. Example: `/offers?environment=test` |
| <code>limit?</code> | <code>number</code> | Page size. Default `20`, maximum `100`. |
| <code>cursor?</code> | <code>string</code> | Opaque token from the previous page's `next_cursor`. Omit for the first page. |
| <code>offerStatus?</code> | <code>[OfferStatus](src/models/offer-status.ts)</code> | Lifecycle filter: `awaiting_payment`, `active`, `paused` or `ended` (case-insensitive). |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | ISO 8601, UTC. Offers created at or after this time. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | ISO 8601, UTC. Offers created at or before this time. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.listOffers(request)`

- **OnSuccess**: <code>[OffersResponseListOffers](src/models/offers-response-list-offers.ts)</code>
- **OnError**: throws <code>[Offers.ListOffersError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.listOffers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersResponseListOffers, Offers.ListOffersError&gt;</code>, with `result.value` of type <code>[OffersResponseListOffers](src/models/offers-response-list-offers.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pauseOffer(request: Offers.PauseOfferRequest, options?: RequestOptions): ApiPromise&lt;OffersPauseResponse, Offers.PauseOfferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pauses a running offer. The offer must belong to the account that owns the API key and be in the key's mode (TEST or LIVE). Any other offer returns HTTP 401 with `E1`. Time spent paused is Unused Time: it is credited to your balance if you later delete the offer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.pauseOffer({ offerId: 1 });
  // TODO: Handle 'response' of type OffersPauseResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.PauseOfferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.pauseOffer({ offerId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersPauseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offerId</code> | <code>number</code> | Path parameter. Example: `45` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.pauseOffer(request)`

- **OnSuccess**: <code>[OffersPauseResponse](src/models/offers-pause-response.ts)</code>
- **OnError**: throws <code>[Offers.PauseOfferError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.pauseOffer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersPauseResponse, Offers.PauseOfferError&gt;</code>, with `result.value` of type <code>[OffersPauseResponse](src/models/offers-pause-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeOffer(request: Offers.ResumeOfferRequest, options?: RequestOptions): ApiPromise&lt;OffersResumeResponse, Offers.ResumeOfferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resumes a paused offer. The offer must belong to the account that owns the API key and be in the key's mode. Any other offer returns HTTP 401 with `E1`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offers.resumeOffer({ offerId: 1 });
  // TODO: Handle 'response' of type OffersResumeResponse
} catch (err) {
  // TODO: Handle 'err' of type Offers.ResumeOfferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offers.resumeOffer({ offerId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OffersResumeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offerId</code> | <code>number</code> | Path parameter. Example: `45` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offers.resumeOffer(request)`

- **OnSuccess**: <code>[OffersResumeResponse](src/models/offers-resume-response.ts)</code>
- **OnError**: throws <code>[Offers.ResumeOfferError](src/resources/offers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offers.resumeOffer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OffersResumeResponse, Offers.ResumeOfferError&gt;</code>, with `result.value` of type <code>[OffersResumeResponse](src/models/offers-resume-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>createWebhookEndpoint(request: Webhooks.CreateWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsResponseCreateWebhookEndpoint, Webhooks.CreateWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an endpoint that Agilis will send events to. **The response includes `secret`, shown only this once:** store it safely and use it to check the `Agilis-Signature` header of every event. Up to 16 endpoints per mode. Org Admin and Developer API keys only; an Advertiser's key is refused (HTTP 403, `E2`). Endpoints belong to the organisation and to your key's mode: a TEST key sees TEST endpoints only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhookEndpoint({
    body: {
      url: "https://hooks.example.com/agilis",
      enabledEvents: [EnabledEvent.OfferStarted, EnabledEvent.OfferEnded, EnabledEvent.EventPublished],
      description: "Order system",
    },
  });
  // TODO: Handle 'response' of type WebhookEndpointsResponseCreateWebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.CreateWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .createWebhookEndpoint({
    body: {
      url: "https://hooks.example.com/agilis",
      enabledEvents: [EnabledEvent.OfferStarted, EnabledEvent.OfferEnded, EnabledEvent.EventPublished],
      description: "Order system",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsResponseCreateWebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[WebhookEndpointsRequest](src/models/webhook-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhookEndpoint(request)`

- **OnSuccess**: <code>[WebhookEndpointsResponseCreateWebhookEndpoint](src/models/webhook-endpoints-response-create-webhook-endpoint.ts)</code>
- **OnError**: throws <code>[Webhooks.CreateWebhookEndpointError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.createWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsResponseCreateWebhookEndpoint, Webhooks.CreateWebhookEndpointError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsResponseCreateWebhookEndpoint](src/models/webhook-endpoints-response-create-webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhookEndpoint(request: Webhooks.DeleteWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsResponseDeleteWebhookEndpoint, Webhooks.DeleteWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an endpoint. Nothing more is sent to it, including retries already scheduled. This cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.deleteWebhookEndpoint({ endpointId: "some example string" });
  // TODO: Handle 'response' of type WebhookEndpointsResponseDeleteWebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.DeleteWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .deleteWebhookEndpoint({ endpointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsResponseDeleteWebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.deleteWebhookEndpoint(request)`

- **OnSuccess**: <code>[WebhookEndpointsResponseDeleteWebhookEndpoint](src/models/webhook-endpoints-response-delete-webhook-endpoint.ts)</code>
- **OnError**: throws <code>[Webhooks.DeleteWebhookEndpointError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.deleteWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsResponseDeleteWebhookEndpoint, Webhooks.DeleteWebhookEndpointError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsResponseDeleteWebhookEndpoint](src/models/webhook-endpoints-response-delete-webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhookEndpoint(request: Webhooks.GetWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsResponseWithId, Webhooks.GetWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One endpoint, without its secret. `failing_since` is when deliveries to it started failing (`null` while they succeed); `disabled_by` is `business` when you turned it off, `system` when Agilis turned it off after 3 days of failures, or `agilis` when Agilis support did.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhookEndpoint({ endpointId: "some example string" });
  // TODO: Handle 'response' of type WebhookEndpointsResponseWithId
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getWebhookEndpoint({ endpointId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsResponseWithId
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhookEndpoint(request)`

- **OnSuccess**: <code>[WebhookEndpointsResponseWithId](src/models/webhook-endpoints-response-with-id.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookEndpointError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsResponseWithId, Webhooks.GetWebhookEndpointError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsResponseWithId](src/models/webhook-endpoints-response-with-id.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhookEvent(request: Webhooks.GetWebhookEventRequest, options?: RequestOptions): ApiPromise&lt;WebhookEventsResponseGetWebhookEvent, Webhooks.GetWebhookEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One webhook event: what was sent, and each delivery's status, attempts and last result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhookEvent({ webhookEventId: "some example string" });
  // TODO: Handle 'response' of type WebhookEventsResponseGetWebhookEvent
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getWebhookEvent({ webhookEventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEventsResponseGetWebhookEvent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>webhookEventId</code> | <code>string</code> | The webhook event id. Example: `whevt_01JD2Y8B3C4D5E6F7G8H9J0K1M` |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhookEvent(request)`

- **OnSuccess**: <code>[WebhookEventsResponseGetWebhookEvent](src/models/webhook-events-response-get-webhook-event.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookEventError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhookEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEventsResponseGetWebhookEvent, Webhooks.GetWebhookEventError&gt;</code>, with `result.value` of type <code>[WebhookEventsResponseGetWebhookEvent](src/models/webhook-events-response-get-webhook-event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookEndpoints(options?: RequestOptions): ApiPromise&lt;WebhookEndpointsResponse, Webhooks.ListWebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your organisation's webhook endpoints in your key's mode. The signing secret is never returned here: it is shown only when the endpoint is created and when its secret is rolled. Org Admin and Developer API keys only; an Advertiser's key is refused (HTTP 403, `E2`). Endpoints belong to the organisation and to your key's mode: a TEST key sees TEST endpoints only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhookEndpoints();
  // TODO: Handle 'response' of type WebhookEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhookEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhookEndpoints()`

- **OnSuccess**: <code>[WebhookEndpointsResponse](src/models/webhook-endpoints-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhookEndpointsError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhookEndpoints().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsResponse, Webhooks.ListWebhookEndpointsError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsResponse](src/models/webhook-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookEvents(request?: Webhooks.ListWebhookEventsRequest, options?: RequestOptions): ApiPromise&lt;WebhookEventsResponse, Webhooks.ListWebhookEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Webhook events of the last 30 days in your key's mode, newest first, each with its deliveries to your endpoints. Use it to find events your server missed. Org Admin and Developer API keys only; an Advertiser's key is refused (HTTP 403, `E2`). Endpoints belong to the organisation and to your key's mode: a TEST key sees TEST endpoints only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhookEvents();
  // TODO: Handle 'response' of type WebhookEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhookEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhookEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type?</code> | <code>[TypeListWebhookEvents](src/models/type-list-webhook-events.ts)</code> | Only events of this type. |
| <code>deliverySuccess?</code> | <code>boolean</code> | `false`: only events not yet delivered to every endpoint. `true`: only events delivered everywhere. |
| <code>limit?</code> | <code>number</code> | Page size, 1 to 100. Default 20. |
| <code>cursor?</code> | <code>string</code> | The `next_cursor` of the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhookEvents(request)`

- **OnSuccess**: <code>[WebhookEventsResponse](src/models/webhook-events-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhookEventsError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhookEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEventsResponse, Webhooks.ListWebhookEventsError&gt;</code>, with `result.value` of type <code>[WebhookEventsResponse](src/models/webhook-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resendWebhookEvent(request: Webhooks.ResendWebhookEventRequest, options?: RequestOptions): ApiPromise&lt;WebhookEventsResendResponse, Webhooks.ResendWebhookEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an event again now, exactly as first sent (same `id`, so your server can recognise a repeat), to one endpoint or to every endpoint it went to. Events can be resent for 15 days. Endpoints that are turned off are skipped.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.resendWebhookEvent({
    webhookEventId: "some example string",
    body: { endpointId: "we_01JD2X4Q7N8P9R0S1T2V3W4X5Y" },
  });
  // TODO: Handle 'response' of type WebhookEventsResendResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ResendWebhookEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .resendWebhookEvent({
    webhookEventId: "some example string",
    body: { endpointId: "we_01JD2X4Q7N8P9R0S1T2V3W4X5Y" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEventsResendResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>webhookEventId</code> | <code>string</code> | The webhook event id. Example: `whevt_01JD2Y8B3C4D5E6F7G8H9J0K1M` |
| <code>body?</code> | <code>[WebhookEventsResendRequest](src/models/webhook-events-resend-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.resendWebhookEvent(request)`

- **OnSuccess**: <code>[WebhookEventsResendResponse](src/models/webhook-events-resend-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ResendWebhookEventError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.resendWebhookEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEventsResendResponse, Webhooks.ResendWebhookEventError&gt;</code>, with `result.value` of type <code>[WebhookEventsResendResponse](src/models/webhook-events-resend-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollWebhookSecret(request: Webhooks.RollWebhookSecretRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsRollSecretResponse, Webhooks.RollWebhookSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces an endpoint's signing secret. **The new secret is in the response, shown only this once.** Until `expires_in` passes, every event is signed with both the new and the old secret (two `v1` values in `Agilis-Signature`), so you can update your server without missing any.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.rollWebhookSecret({
    endpointId: "some example string",
    body: { expiresIn: ExpiresIn._24H },
  });
  // TODO: Handle 'response' of type WebhookEndpointsRollSecretResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.RollWebhookSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .rollWebhookSecret({ endpointId: "some example string", body: { expiresIn: ExpiresIn._24H } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsRollSecretResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` |
| <code>body?</code> | <code>[WebhookEndpointsRollSecretRequest](src/models/webhook-endpoints-roll-secret-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.rollWebhookSecret(request)`

- **OnSuccess**: <code>[WebhookEndpointsRollSecretResponse](src/models/webhook-endpoints-roll-secret-response.ts)</code>
- **OnError**: throws <code>[Webhooks.RollWebhookSecretError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.rollWebhookSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsRollSecretResponse, Webhooks.RollWebhookSecretError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsRollSecretResponse](src/models/webhook-endpoints-roll-secret-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendTestWebhook(request: Webhooks.SendTestWebhookRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsTestResponse, Webhooks.SendTestWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends one sample event to the endpoint now, signed like any other, with `"test": true` in its body, and answers with the result. `data.object` is your organisation's latest Offer or Event in this mode, or `null` if there is none. A test event is never retried and never counts towards the endpoint failing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.sendTestWebhook({
    endpointId: "some example string",
    body: { type: Type.OfferStarted },
  });
  // TODO: Handle 'response' of type WebhookEndpointsTestResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.SendTestWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .sendTestWebhook({ endpointId: "some example string", body: { type: Type.OfferStarted } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsTestResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` |
| <code>body?</code> | <code>[WebhookEndpointsTestRequest](src/models/webhook-endpoints-test-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.sendTestWebhook(request)`

- **OnSuccess**: <code>[WebhookEndpointsTestResponse](src/models/webhook-endpoints-test-response.ts)</code>
- **OnError**: throws <code>[Webhooks.SendTestWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.sendTestWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsTestResponse, Webhooks.SendTestWebhookError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsTestResponse](src/models/webhook-endpoints-test-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhookEndpoint(request: Webhooks.UpdateWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointsResponseWithId, Webhooks.UpdateWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes an endpoint. Send only what changes. Turning an endpoint back on (`enabled`) clears its failing state; events that stopped being retried while it was off are not sent again unless you resend them. An endpoint that Agilis support turned off can only be turned back on by Agilis support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.updateWebhookEndpoint({
    endpointId: "some example string",
    body: { enabledEvents: [EnabledEvent.U002A] },
  });
  // TODO: Handle 'response' of type WebhookEndpointsResponseWithId
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UpdateWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .updateWebhookEndpoint({ endpointId: "some example string", body: { enabledEvents: [EnabledEvent.U002A] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointsResponseWithId
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The endpoint id. Example: `we_01JD2X4Q7N8P9R0S1T2V3W4X5Y` |
| <code>body?</code> | <code>[WebhookEndpointsRequestUpdateWebhookEndpoint](src/models/webhook-endpoints-request-update-webhook-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.updateWebhookEndpoint(request)`

- **OnSuccess**: <code>[WebhookEndpointsResponseWithId](src/models/webhook-endpoints-response-with-id.ts)</code>
- **OnError**: throws <code>[Webhooks.UpdateWebhookEndpointError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.updateWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointsResponseWithId, Webhooks.UpdateWebhookEndpointError&gt;</code>, with `result.value` of type <code>[WebhookEndpointsResponseWithId](src/models/webhook-endpoints-response-with-id.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgilisDatingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

