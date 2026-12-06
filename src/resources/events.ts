import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  environmentListEventsSchema,
  type EnvironmentListEvents,
} from "../models/environment-list-events.js";
import {
  environmentPublishEventSchema,
  type EnvironmentPublishEvent,
} from "../models/environment-publish-event.js";
import { environmentSchema, type Environment } from "../models/environment.js";
import {
  eventCategoriesResponseSchema,
  type EventCategoriesResponse,
} from "../models/event-categories-response.js";
import { eventConfigResponseSchema, type EventConfigResponse } from "../models/event-config-response.js";
import {
  eventCurrenciesResponseSchema,
  type EventCurrenciesResponse,
} from "../models/event-currencies-response.js";
import { eventStatusSchema, type EventStatus } from "../models/event-status.js";
import { eventSchema, type Event } from "../models/event.js";
import {
  eventsAnalyticsResponseSchema,
  type EventsAnalyticsResponse,
} from "../models/events-analytics-response.js";
import { eventsCancelResponseSchema, type EventsCancelResponse } from "../models/events-cancel-response.js";
import {
  eventsPreviewResponseSchema,
  type EventsPreviewResponse,
} from "../models/events-preview-response.js";
import {
  eventsRescheduleRequestSchema,
  type EventsRescheduleRequest,
} from "../models/events-reschedule-request.js";
import {
  eventsRescheduleResponseSchema,
  type EventsRescheduleResponse,
} from "../models/events-reschedule-response.js";
import {
  eventsResponseDeleteEventSchema,
  type EventsResponseDeleteEvent,
} from "../models/events-response-delete-event.js";
import {
  eventsResponseEditEventSchema,
  type EventsResponseEditEvent,
} from "../models/events-response-edit-event.js";
import {
  eventsResponseListEventsSchema,
  type EventsResponseListEvents,
} from "../models/events-response-list-events.js";
import { eventsResponseSchema, type EventsResponse } from "../models/events-response.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import { paymentMethodSchema, type PaymentMethod } from "../models/payment-method.js";
import { returnCodeSchema, type ReturnCode } from "../models/return-code.js";
import type { Servers } from "../servers.js";

export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Event
   *
   * @remarks
   * Cancels a published event. **Irreversible, and the listing fee is not refunded.** Within a few
   * minutes the app marks it cancelled and every open or accepted invitation to it is cancelled.
   * **You are responsible for informing everyone who booked through your own booking system**;
   * Agilis may notify its members but does not guarantee it. Please cancel rather than leaving a
   * listing up for an event that is not running, so nobody turns up to a closed door. No request
   * body.
   *
   * @returns S1: Event cancelled. The listing fee is not refunded. E2: The event has already ended
   * or been cancelled.
   *
   * @throws {@link Events.CancelEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelEvent(
    request: Events.CancelEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsCancelResponse, Events.CancelEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events/{event_id}/cancel"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [{ name: "dry_run", value: request.dryRun, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventsCancelResponseSchema },
        errorFactory: Events.CancelEventError,
      },
      options,
    );
  }

  /**
   * Delete Event
   *
   * @remarks
   * Removes an event that no member has interacted with yet, for example one published by mistake.
   * Once any member has marked themselves as going, invited someone, or opened your booking page,
   * the event can no longer be deleted: cancel it instead, so those members are told. Deleting does
   * not return the listing fee.
   *
   * @returns S1: Event deleted. E5: Members have already interacted with this event. Use `POST
   * /events/{event_id}/cancel`.
   *
   * @throws {@link Events.DeleteEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvent(
    request: Events.DeleteEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsResponseDeleteEvent, Events.DeleteEventError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [{ name: "dry_run", value: request.dryRun, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventsResponseDeleteEventSchema },
        errorFactory: Events.DeleteEventError,
      },
      options,
    );
  }

  /**
   * Edit Event
   *
   * @remarks
   * Changes a published event, **free of charge**. Send only the fields to change. Editable: title,
   * description, booking page, ticket price, venue and image. **Not dates** — use Reschedule. A
   * wording change re-determines the category, which the response returns; preview first if you
   * want to see it. A new image goes through the same checks as on publish and is stored at new
   * URLs (invitations already sent keep the picture they were sent with). Members see the change
   * within a few minutes. When uploading a file, send the request as `POST` with the header
   * `X-HTTP-Method-Override: PATCH`, because file uploads need a POST body. **You remain
   * responsible for telling everyone who booked through your own booking system** about any change;
   * Agilis may notify its members but does not guarantee it.
   *
   * @returns S1: Event updated. `changed_fields` lists what changed; `category` is the category
   * after the change; `venue_changed` says whether members will be told of a venue change. E2: A
   * new image failed content moderation (nothing changed), or the event has ended or been cancelled
   * and cannot be edited.
   *
   * @throws {@link Events.EditEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  editEvent(
    request: Events.EditEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsResponseEditEvent, Events.EditEventError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "text", name: "title", value: request.title, schema: s.optional(s.string()) },
            { kind: "text", name: "description", value: request.description, schema: s.optional(s.string()) },
            { kind: "text", name: "url", value: request.url, schema: s.optional(s.string()) },
            {
              kind: "text",
              name: "advertised_name",
              value: request.advertisedName,
              schema: s.optional(s.string()),
            },
            { kind: "text", name: "venue_name", value: request.venueName, schema: s.optional(s.string()) },
            { kind: "text", name: "address", value: request.address, schema: s.optional(s.string()) },
            { kind: "text", name: "city", value: request.city, schema: s.optional(s.string()) },
            {
              kind: "text",
              name: "country_code",
              value: request.countryCode,
              schema: s.optional(s.string()),
            },
            { kind: "text", name: "location", value: request.location, schema: s.optional(s.string()) },
            { kind: "text", name: "price_min", value: request.priceMin, schema: s.optional(s.string()) },
            { kind: "text", name: "price_max", value: request.priceMax, schema: s.optional(s.string()) },
            { kind: "text", name: "currency", value: request.currency, schema: s.optional(s.string()) },
            { kind: "file", name: "image", value: request.image },
            {
              kind: "text",
              name: "preview_token",
              value: request.previewToken,
              schema: s.optional(s.string()),
            },
            {
              kind: "text",
              name: "source_event_id",
              value: request.sourceEventId,
              schema: s.optional(s.string()),
            },
            { kind: "text", name: "crop[x]", value: request.cropX, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[y]", value: request.cropY, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[w]", value: request.cropW, schema: s.optional(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: eventsResponseEditEventSchema },
        errorFactory: Events.EditEventError,
      },
      options,
    );
  }

  /**
   * View Event
   *
   * @remarks
   * One event: the same fields as the list, plus what it cost (`listing_price`, `billing_currency`,
   * `invoice_id`), whether you may change it (`can_manage`, `can_delete`), whether members have
   * interacted with it, the stored image's size and crop (`image_master`), and its `history`: every
   * action taken on it, by whom and when.
   *
   * @returns Event returned.
   *
   * @throws {@link Events.GetEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEvent(
    request: Events.GetEventRequest,
    options?: RequestOptions,
  ): ApiPromise<Event, Events.GetEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventSchema },
        errorFactory: Events.GetEventError,
      },
      options,
    );
  }

  /**
   * View Event Analytics
   *
   * @remarks
   * Returns engagement for one event over the requested interval. Figures are refreshed every few
   * minutes; `as_of` says when, and is `null` until the first member interaction.
   *
   * @returns Analytics returned successfully.
   *
   * @throws {@link Events.GetEventAnalyticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventAnalytics(
    request: Events.GetEventAnalyticsRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsAnalyticsResponse, Events.GetEventAnalyticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events/{event_id}/analytics"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [{ name: "interval", value: request.interval, schema: intervalSchema }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventsAnalyticsResponseSchema },
        errorFactory: Events.GetEventAnalyticsError,
      },
      options,
    );
  }

  /**
   * Event Config
   *
   * @remarks
   * What publishing costs, your own balance (the API key owner's, which pays for what you publish)
   * and the Organisation total, whether LIVE publishing is open, the accepted currencies and the
   * image limits. Useful before a publish, or to show the fee in your own system. `listing_fee` is
   * £10 converted at the day's European Central Bank reference rate into your organisation's
   * billing currency (`currency`); `exchange_rate_per_gbp` is the rate used and
   * `exchange_rate_date` its date (`1` and `null` for GBP). All three are `null` when your billing
   * currency cannot be billed right now (see `E6` on Publish Event). `environment` is your API
   * key's mode (`TEST` or `LIVE`), and `balance` and `organisation_balance` are the balances for
   * that mode: **TEST and LIVE balances are separate**, so a TEST key never shows the LIVE balance.
   *
   * @returns Returned successfully.
   *
   * @throws {@link Events.GetEventConfigError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventConfig(options?: RequestOptions): ApiPromise<EventConfigResponse, Events.GetEventConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/event-config"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventConfigResponseSchema },
        errorFactory: Events.GetEventConfigError,
      },
      options,
    );
  }

  /**
   * Event Categories
   *
   * @remarks
   * Returns the Agilis event categories, **for display**: for example to label an event in your own
   * system with the category the API chose for it. It is not an input. The category of an event is
   * determined from its title, description and venue name (see [Preview
   * Event](https://www.agilis.dating/api-doc#previewEventSectionid)). Names are returned in the
   * language of your `Accept-Language` header, falling back to English.
   *
   * @returns Categories returned successfully.
   *
   * @throws {@link Events.ListEventCategoriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventCategories(
    options?: RequestOptions,
  ): ApiPromise<EventCategoriesResponse, Events.ListEventCategoriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/event-categories"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventCategoriesResponseSchema },
        errorFactory: Events.ListEventCategoriesError,
      },
      options,
    );
  }

  /**
   * Event Currencies
   *
   * @remarks
   * The currency codes a ticket price may be quoted in: every currency with an exchange rate on
   * file, which is what lets the app sort events by price across currencies. Use one of these for
   * `currency` on publish and edit. This is the currency members see on the price pill; it has no
   * effect on what you are charged.
   *
   * @returns Currencies returned successfully.
   *
   * @throws {@link Events.ListEventCurrenciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventCurrencies(
    options?: RequestOptions,
  ): ApiPromise<EventCurrenciesResponse, Events.ListEventCurrenciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/event-currencies"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventCurrenciesResponseSchema },
        errorFactory: Events.ListEventCurrenciesError,
      },
      options,
    );
  }

  /**
   * View Events
   *
   * @remarks
   * Returns events, newest first, with cursor pagination in the same envelope as `GET /offers`.
   * **Who sees what:** an organisation admin's key sees every event in the organisation, whoever
   * created it; a developer's key sees the whole organisation's events read-only; an advertiser's
   * key sees its own. `attendees` is always a **band** (`<10`, `10-25`, `26-50`, `50+`), never an
   * exact number: member privacy comes first, and an exact count on a small event would let
   * attendance be inferred.
   *
   * @returns Events returned successfully.
   *
   * @throws {@link Events.ListEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvents(
    request: Events.ListEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsResponseListEvents, Events.ListEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [
          { name: "environment", value: request.environment, schema: environmentListEventsSchema },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "event_status",
            value: request.eventStatus,
            schema: s.optional(s.lazy(() => eventStatusSchema)),
          },
          { name: "owner_user_id", value: request.ownerUserId, schema: s.optional(s.int()) },
          { name: "created_after", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "created_before", value: request.createdBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventsResponseListEventsSchema },
        errorFactory: Events.ListEventsError,
      },
      options,
    );
  }

  /**
   * Preview Event
   *
   * @remarks
   * Shows you what `POST /events` would do, **without publishing or charging**: the category your
   * wording will get, the fee and your balance, and — if you include an image — the processed
   * picture with its 16:9 crop applied, plus a `preview_token` that `POST /events` accepts instead
   * of the file, so the published image is byte-for-byte the one you saw. Same fields as `POST
   * /events`; `image` and `payment_method` are optional and no `Idempotency-Key` is needed. A
   * rejected image returns `E2` here, before any payment. **Rate-limited** per organisation (60
   * previews per hour): each preview costs an image check and a classification.
   *
   * @returns S1: Preview returned. `category` is what publishing this wording will get;
   * `image.preview_token` is single-use, bound to your organisation and valid for 24 hours
   * (`expires_at`); `image.preview_url` is a short-lived signed link to the processed picture.
   * `listing_fee` is in your billing currency (`currency`). If your billing currency cannot be
   * billed right now, the preview still returns `S1`, with `listing_fee` `null` and
   * `balance_sufficient` `false`, and publishing would return `E6`. E2: The image failed content
   * moderation.
   *
   * @throws {@link Events.PreviewEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  previewEvent(
    request: Events.PreviewEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsPreviewResponse, Events.PreviewEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events/preview"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "text", name: "title", value: request.title, schema: s.string() },
            { kind: "text", name: "description", value: request.description, schema: s.string() },
            { kind: "text", name: "venue_name", value: request.venueName, schema: s.string() },
            { kind: "text", name: "address", value: request.address, schema: s.string() },
            { kind: "text", name: "city", value: request.city, schema: s.string() },
            { kind: "text", name: "country_code", value: request.countryCode, schema: s.string() },
            { kind: "text", name: "location", value: request.location, schema: s.array(s.float64()) },
            { kind: "text", name: "starts_at", value: request.startsAt, schema: s.dateTime() },
            { kind: "text", name: "ends_at", value: request.endsAt, schema: s.dateTime() },
            { kind: "text", name: "url", value: request.url, schema: s.string() },
            { kind: "text", name: "environment", value: request.environment, schema: environmentSchema },
            {
              kind: "text",
              name: "advertised_name",
              value: request.advertisedName,
              schema: s.optional(s.string()),
            },
            { kind: "text", name: "price_min", value: request.priceMin, schema: s.optional(s.float64()) },
            { kind: "text", name: "price_max", value: request.priceMax, schema: s.optional(s.float64()) },
            { kind: "text", name: "currency", value: request.currency, schema: s.optional(s.string()) },
            { kind: "file", name: "image", value: request.image },
            { kind: "text", name: "crop[x]", value: request.cropX, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[y]", value: request.cropY, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[w]", value: request.cropW, schema: s.optional(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: eventsPreviewResponseSchema },
        errorFactory: Events.PreviewEventError,
      },
      options,
    );
  }

  /**
   * Publish Event
   *
   * @remarks
   * Publishes one dated event. Sent as `multipart/form-data`. Publishing costs one flat price,
   * deducted from your balance: **£10, converted into your organisation's billing currency at the
   * day's European Central Bank reference rate**. The charge and the event are created together: if
   * your balance is too low, nothing is created and nothing is charged. Listings are
   * **non-refundable** once published, including if you later cancel. A recurring class is one
   * event per date. **There is no `category_id`:** the category is determined from your title,
   * description and venue name and returned in the response — preview it first if you want to see
   * it before paying.
   *
   * @returns S1: Event published. `amount_charged` and `currency` show what was taken from your
   * balance, in your billing currency (0 for TEST); `category` is the category determined for it. A
   * LIVE event appears in the app within a few minutes. E2: The image failed content moderation.
   * Nothing was charged. Retry with the same Idempotency-Key and a different image. E3:
   * Insufficient balance. Nothing was created. LIVE: top up in the Ad Portal. TEST: add free test
   * funds with [POST /balance/test-funds](https://www.agilis.dating/api-doc#testFundsSection) (MCP:
   * `add_test_funds`; no card, nothing charged). Then retry with the same Idempotency-Key. The TEST
   * message says so: "Your Test balance is insufficient. Add free test funds with POST
   * /balance/test-funds (MCP: add_test_funds) or in the Ad Portal under Balance, then try again."
   * (see [Add Test Funds](https://www.agilis.dating/api-doc#testFundsSection)). E17: LIVE only:
   * this would go over one of your organisation's spending limits (for one listing, a day or a
   * month, the organisation's or the API key owner's own). Nothing was created or charged. `limit`
   * gives `applies_to` (`organisation` or `person`), `period` (`listing`, `day` or `month`),
   * `amount`, `spent`, `price`, `currency`, `resets_at` (UTC, `null` for one listing) and
   * `time_zone`. An Org Admin sets limits in the Ad Portal under Settings. A dry run returns the
   * same.
   *
   * @throws {@link Events.PublishEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publishEvent(
    request: Events.PublishEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsResponse, Events.PublishEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [{ name: "dry_run", value: request.dryRun, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "text", name: "title", value: request.title, schema: s.string() },
            { kind: "text", name: "description", value: request.description, schema: s.string() },
            { kind: "text", name: "venue_name", value: request.venueName, schema: s.string() },
            { kind: "text", name: "address", value: request.address, schema: s.string() },
            { kind: "text", name: "city", value: request.city, schema: s.string() },
            { kind: "text", name: "country_code", value: request.countryCode, schema: s.string() },
            { kind: "text", name: "location", value: request.location, schema: s.array(s.float64()) },
            { kind: "text", name: "starts_at", value: request.startsAt, schema: s.dateTime() },
            { kind: "text", name: "ends_at", value: request.endsAt, schema: s.dateTime() },
            { kind: "text", name: "url", value: request.url, schema: s.string() },
            {
              kind: "text",
              name: "payment_method",
              value: request.paymentMethod,
              schema: paymentMethodSchema,
            },
            {
              kind: "text",
              name: "environment",
              value: request.environment,
              schema: environmentPublishEventSchema,
            },
            {
              kind: "text",
              name: "advertised_name",
              value: request.advertisedName,
              schema: s.optional(s.string()),
            },
            { kind: "text", name: "price_min", value: request.priceMin, schema: s.optional(s.float64()) },
            { kind: "text", name: "price_max", value: request.priceMax, schema: s.optional(s.float64()) },
            { kind: "text", name: "currency", value: request.currency, schema: s.optional(s.string()) },
            { kind: "file", name: "image", value: request.image },
            {
              kind: "text",
              name: "preview_token",
              value: request.previewToken,
              schema: s.optional(s.string()),
            },
            {
              kind: "text",
              name: "source_event_id",
              value: request.sourceEventId,
              schema: s.optional(s.int()),
            },
            { kind: "text", name: "crop[x]", value: request.cropX, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[y]", value: request.cropY, schema: s.optional(s.int()) },
            { kind: "text", name: "crop[w]", value: request.cropW, schema: s.optional(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: eventsResponseSchema },
        errorFactory: Events.PublishEventError,
      },
      options,
    );
  }

  /**
   * Reschedule Event
   *
   * @remarks
   * Moves a published event to a new date, at no charge. Within a few minutes the app shows the new
   * date, and anyone who had accepted an invitation to the event is asked to confirm again, because
   * nobody has agreed to the new date yet. **You are responsible for informing everyone who booked
   * through your own booking system** of the change and the reason for it; Agilis may notify its
   * members but does not guarantee it, and is not responsible for communication about your event.
   * Use this rather than cancelling and publishing again.
   *
   * @returns S1: Event rescheduled. E2: The event has already ended or been cancelled and cannot be
   * amended.
   *
   * @throws {@link Events.RescheduleEventError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rescheduleEvent(
    request: Events.RescheduleEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventsRescheduleResponse, Events.RescheduleEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events/{event_id}/reschedule"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: eventsRescheduleRequestSchema },
      },
      {
        success: { kind: "json", schema: eventsRescheduleResponseSchema },
        errorFactory: Events.RescheduleEventError,
      },
      options,
    );
  }
}

export namespace Events {
  export type CancelEventRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
    /**
     * Optional. `true` checks that the event can be cancelled and answers `dry_run: true`. Nothing
     * changes.
     */
    dryRun?: boolean;
  };

  export class CancelEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelEventError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type DeleteEventRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
    /**
     * Optional. `true` checks that the event can be deleted and answers `dry_run: true` (or `E5` if
     * members have interacted). Nothing changes.
     */
    dryRun?: boolean;
  };

  export class DeleteEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type EditEventRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    title?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    description?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    url?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    advertisedName?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    venueName?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    address?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    city?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    countryCode?: string;
    /**
     * Same rules as on publish. Changing the venue tells members who are going that the venue
     * changed. Send `advertised_name` empty to go back to your trading name. Changing only the name
     * does not change the category and notifies nobody.
     */
    location?: string;
    /** A price change must send all three (all blank to show no price). */
    priceMin?: string;
    /** A price change must send all three (all blank to show no price). */
    priceMax?: string;
    /** A price change must send all three (all blank to show no price). */
    currency?: string;
    /** A replacement picture. Same rules as on publish; moderated. */
    image?: FileInput;
    /** Alternatives to `image`, as on publish. */
    previewToken?: string;
    /** Alternatives to `image`, as on publish. */
    sourceEventId?: string;
    /**
     * On its own: re-frame the existing image from the stored original, with no re-upload. With
     * `image`: the area of the new picture.
     */
    cropX?: number;
    /**
     * On its own: re-frame the existing image from the stored original, with no re-upload. With
     * `image`: the area of the new picture.
     */
    cropY?: number;
    /**
     * On its own: re-frame the existing image from the stored original, with no re-upload. With
     * `image`: the area of the new picture.
     */
    cropW?: number;
  };

  export class EditEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<EditEventError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type GetEventRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
  };

  export class GetEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type GetEventAnalyticsRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
    /** One of `24h`, `7d`, `30d`, `60d`, `90d` or `all`. */
    interval: Interval;
  };

  export class GetEventAnalyticsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventAnalyticsError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GetEventConfigError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventConfigError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export class ListEventCategoriesError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventCategoriesError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class ListEventCurrenciesError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventCurrenciesError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type ListEventsRequest = {
    /** `test` or `live`. Case-insensitive. Must be your API key's own mode. */
    environment: EnvironmentListEvents;
    /** Between 1 and 100. Default `20`. */
    limit?: number;
    /** The `next_cursor` from the previous page. */
    cursor?: string;
    /** One of `upcoming`, `scheduled`, `rescheduled`, `cancelled` or `ended`. */
    eventStatus?: EventStatus;
    /** Organisation admins: only the events created by this user. */
    ownerUserId?: number;
    /** ISO 8601, UTC only. */
    createdAfter?: Date;
    /** ISO 8601, UTC only. */
    createdBefore?: Date;
  };

  export const listEventsRequestSchema: Schema<ListEventsRequest> = s.lazySchema(() =>
    s.object<ListEventsRequest>({
      environment: environmentListEventsSchema,
      limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      cursor: s.optional(s.string()),
      eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
      ownerUserId: s.optional(s.int()),
      createdAfter: s.optional(s.dateTime()),
      createdBefore: s.optional(s.dateTime()),
    }),
  );

  export class ListEventsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventsError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreviewEventRequest = {
    /** Up to 120 characters. */
    title: string;
    /** Up to 5,000 characters. */
    description: string;
    /** Example: `Bar Salsa`. Read, with the title and description, to determine the category. */
    venueName: string;
    /** Street address of the venue. */
    address: string;
    /** Example: `London` */
    city: string;
    /** ISO 3166-1 alpha-2. Example: `GB` (not UK). */
    countryCode: string;
    /**
     * Latitude first, then longitude, of the venue. Example: `51.5133`, `-0.1300`. **Coordinates
     * are required and an address is not a substitute.** Every member sees how far the venue is
     * from them, and that distance orders the list and drives the radius filter. `address` and
     * `city` are shown to members but are never converted to coordinates on our side.
     */
    location: number[];
    /**
     * ISO 8601, UTC only. Must be in the future and no more than 5 years ahead. Example:
     * `2027-10-16T18:30:00Z`
     */
    startsAt: Date;
    /** ISO 8601, UTC only. Must be after `starts_at`. */
    endsAt: Date;
    /**
     * **Required.** The http(s) address of your own booking page. Members tap through to it to
     * book; Agilis does not sell tickets. An event cannot be published without one.
     */
    url: string;
    /**
     * `TEST` or `LIVE`. Must be your API key's own mode (HTTP 403 otherwise). Decides whether
     * `balance_after` subtracts the fee; `balance` is the balance for that mode.
     */
    environment: Environment;
    /**
     * The business name members see as “Listed by …” instead of your trading name. Up to 100
     * characters; must not start with http://, https:// or www.; no HTML or line breaks. Omit or
     * send empty to show your trading name. You must be authorised by the business you name.
     */
    advertisedName?: string;
    /**
     * Ticket price, shown to members. Omit both to show no price (such events sort after priced
     * ones when members sort by price). Send `0` for both to mark the event as free. Send the same
     * value twice for a single price.
     */
    priceMin?: number;
    /**
     * Ticket price, shown to members. Omit both to show no price (such events sort after priced
     * ones when members sort by price). Send `0` for both to mark the event as free. Send the same
     * value twice for a single price.
     */
    priceMax?: number;
    /**
     * Currency of the ticket price, one of [`GET
     * /event-currencies`](https://www.agilis.dating/api-doc#eventCurrenciesSectionid). Required
     * whenever a price is supplied. It describes the ticket price only and has no effect on what
     * you are charged.
     */
    currency?: string;
    /**
     * JPG or PNG, detected from the file's content (not its name), up to **10 MB**, at least **1280
     * × 720** pixels. Members see events at 16:9: the image is scaled to fill a 16:9 frame with its
     * centre kept and the overflow trimmed (a *centred cover crop*), never stretched or
     * letterboxed. Pass `crop[x]`, `crop[y]`, `crop[w]` to choose the area yourself. If the area
     * would be below 1280 × 720 the image is rejected rather than enlarged. Every image is decoded
     * and re-encoded (so only a fresh copy is stored, with EXIF data including GPS removed),
     * content-moderated, and scanned. Use `POST /events/preview` to see the result before paying.
     */
    image?: FileInput;
    /**
     * With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9
     * area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop.
     */
    cropX?: number;
    /**
     * With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9
     * area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop.
     */
    cropY?: number;
    /**
     * With `image`: the top-left corner and width, in pixels of the uploaded image, of the 16:9
     * area to use. The height is derived. Minimum width 1280. Omit for the centred cover crop.
     */
    cropW?: number;
  };

  export class PreviewEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreviewEventError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type PublishEventRequest = {
    /**
     * Optional. `true` runs every check a real publish makes (the fields, LIVE availability, the
     * Terms, the fee, the category, the image and its moderation, your balance and any spending
     * limit) and gives the same answer, or the same refusal, that the publish would. On success it
     * gives `listing_fee`, `amount_to_charge`, `category`, and `balance` and `balance_after` (your
     * own balance before and after), marked `dry_run: true`. Nothing is created, stored or charged,
     * and no `Idempotency-Key` is needed.
     */
    dryRun?: boolean;
    /**
     * A unique value per event, for example a UUID. Retrying with the same key and the same fields
     * returns the original response and never charges twice.
     */
    idempotencyKey: string;
    /** Up to 120 characters. */
    title: string;
    /** Up to 5,000 characters. */
    description: string;
    /** Example: `Bar Salsa`. Read, with the title and description, to determine the category. */
    venueName: string;
    /** Street address of the venue. */
    address: string;
    /** Example: `London` */
    city: string;
    /** ISO 3166-1 alpha-2. Example: `GB` (not UK). */
    countryCode: string;
    /**
     * Latitude first, then longitude, of the venue. Example: `51.5133`, `-0.1300`. **Coordinates
     * are required and an address is not a substitute.** Every member sees how far the venue is
     * from them, and that distance orders the list and drives the radius filter. `address` and
     * `city` are shown to members but are never converted to coordinates on our side.
     */
    location: number[];
    /**
     * ISO 8601, UTC only. Must be in the future and no more than 5 years ahead. Example:
     * `2027-10-16T18:30:00Z`
     */
    startsAt: Date;
    /** ISO 8601, UTC only. Must be after `starts_at`. */
    endsAt: Date;
    /**
     * **Required.** The http(s) address of your own booking page. Members tap through to it to
     * book; Agilis does not sell tickets. An event cannot be published without one.
     */
    url: string;
    /** `B` — pay from your balance. Payment by Stripe link is not available for events. */
    paymentMethod: PaymentMethod;
    /**
     * `TEST` or `LIVE`. Must be your API key's own mode: a `pk_live_` key publishes LIVE events
     * only, a `pk_test_` key TEST events only (HTTP 403 otherwise). A TEST event is validated,
     * classified and moderated in full, including the balance check against your TEST balance, but
     * is never charged, never invoiced and never shown to members.
     */
    environment: EnvironmentPublishEvent;
    /**
     * The business name members see as “Listed by …” instead of your trading name. Up to 100
     * characters; must not start with http://, https:// or www.; no HTML or line breaks. Omit or
     * send empty to show your trading name. You must be authorised by the business you name.
     */
    advertisedName?: string;
    /**
     * Ticket price, shown to members. Omit both to show no price (such events sort after priced
     * ones when members sort by price). Send `0` for both to mark the event as free. Send the same
     * value twice for a single price.
     */
    priceMin?: number;
    /**
     * Ticket price, shown to members. Omit both to show no price (such events sort after priced
     * ones when members sort by price). Send `0` for both to mark the event as free. Send the same
     * value twice for a single price.
     */
    priceMax?: number;
    /**
     * Currency of the ticket price, one of [`GET
     * /event-currencies`](https://www.agilis.dating/api-doc#eventCurrenciesSectionid). Required
     * whenever a price is supplied. It describes the ticket price only and has no effect on what
     * you are charged.
     */
    currency?: string;
    /**
     * JPG or PNG, detected from the file's content (not its name), up to **10 MB**, at least **1280
     * × 720** pixels. Members see events at 16:9: the image is scaled to fill a 16:9 frame with its
     * centre kept and the overflow trimmed (a *centred cover crop*), never stretched or
     * letterboxed. Pass `crop[x]`, `crop[y]`, `crop[w]` to choose the area yourself. If the area
     * would be below 1280 × 720 the image is rejected rather than enlarged. Every image is decoded
     * and re-encoded (so only a fresh copy is stored, with EXIF data including GPS removed),
     * content-moderated, and scanned. Use `POST /events/preview` to see the result before paying.
     */
    image?: FileInput;
    /**
     * From `POST /events/preview`. Publishes exactly the image you previewed, with the crop you
     * saw. Single-use.
     */
    previewToken?: string;
    /**
     * Reuse the image of one of your organisation's existing events, for example last week's class.
     * The image is copied to the new event (not shared). Send `crop[]` on a later `PATCH` to
     * re-frame it.
     */
    sourceEventId?: number;
    /** With `image` only: the 16:9 area to use. See Preview Event. */
    cropX?: number;
    /** With `image` only: the 16:9 area to use. See Preview Event. */
    cropY?: number;
    /** With `image` only: the 16:9 area to use. See Preview Event. */
    cropW?: number;
  };

  export class PublishEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Declared<"returnCode6", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublishEventError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 422, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode6", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type RescheduleEventRequest = {
    /** Path parameter. Example: `3104` */
    eventId: number;
    body: EventsRescheduleRequest;
  };

  export class RescheduleEventError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<RescheduleEventError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }
}
