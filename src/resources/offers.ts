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
  balanceTestFundsResponseSchema,
  type BalanceTestFundsResponse,
} from "../models/balance-test-funds-response.js";
import { buttonPresetSchema, type ButtonPreset } from "../models/button-preset.js";
import { categoriesResponseSchema, type CategoriesResponse } from "../models/categories-response.js";
import {
  environmentCreateOfferSchema,
  type EnvironmentCreateOffer,
} from "../models/environment-create-offer.js";
import {
  environmentListOffersSchema,
  type EnvironmentListOffers,
} from "../models/environment-list-offers.js";
import { genderAllSchema, type GenderAll } from "../models/gender-all.js";
import { interestsResponseSchema, type InterestsResponse } from "../models/interests-response.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import { offerAnalyticsSchema, type OfferAnalytics } from "../models/offer-analytics.js";
import { offerStatusSchema, type OfferStatus } from "../models/offer-status.js";
import { offerSchema, type Offer } from "../models/offer.js";
import { offersPauseResponseSchema, type OffersPauseResponse } from "../models/offers-pause-response.js";
import {
  offersPriceEstimateRequestInternalSchema,
  type OffersPriceEstimateRequest,
} from "../models/offers-price-estimate-request.js";
import {
  offersPriceEstimateResponseSchema,
  type OffersPriceEstimateResponse,
} from "../models/offers-price-estimate-response.js";
import {
  offersResponseDeleteOfferSchema,
  type OffersResponseDeleteOffer,
} from "../models/offers-response-delete-offer.js";
import {
  offersResponseListOffersSchema,
  type OffersResponseListOffers,
} from "../models/offers-response-list-offers.js";
import { offersResponseSchema, type OffersResponse } from "../models/offers-response.js";
import { offersResumeResponseSchema, type OffersResumeResponse } from "../models/offers-resume-response.js";
import {
  paymentMethodAgilisAdvertisingRestApiOffersSchema,
  type PaymentMethodAgilisAdvertisingRestApiOffers,
} from "../models/payment-method-agilis-advertising-rest-api-offers.js";
import { returnCodeSchema, type ReturnCode } from "../models/return-code.js";
import type { Servers } from "../servers.js";

export class Offers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Test Funds
   *
   * @remarks
   * **TEST keys only.** Adds free test funds to your own TEST balance (the API key owner's) and to
   * your organisation's, so you can create TEST offers and publish TEST events without a card.
   * Nothing is charged, no invoice is raised, and a LIVE balance never changes. There is no request
   * body and no limit on how often you call it.
   *
   * **A fixed amount in your billing currency**, the same every time and never converted: GBP, EUR,
   * USD and CHF **100**; CAD, AUD and NZD **200**; PLN and AED **500**; DKK, NOK and SEK **1,000**;
   * MXN **2,000**. Any other billing currency: **100**.
   *
   * A LIVE key is refused with HTTP 403 and nothing changes: LIVE balances are topped up in the Ad
   * Portal. The addition is sent as a `balance.topped_up` webhook event in TEST mode, and is listed
   * on the Ad Portal's API activity page.
   *
   * @returns S1: Test funds added to your TEST balance. Nothing was charged.
   *
   * @throws {@link Offers.AddTestFundsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addTestFunds(options?: RequestOptions): ApiPromise<BalanceTestFundsResponse, Offers.AddTestFundsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/balance/test-funds"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: balanceTestFundsResponseSchema },
        errorFactory: Offers.AddTestFundsError,
      },
      options,
    );
  }

  /**
   * Create Offer
   *
   * @remarks
   * Creates a new offer for the authenticated advertiser. The request is sent as
   * `multipart/form-data` with the offer image supplied as a binary file stream. The image is
   * checked by automated content moderation before the offer is created: if it fails, nothing is
   * created and nothing is charged.
   *
   * **Paying by Stripe link** (`payment_method=E`): the offer is created in **Awaiting Payment**
   * and the response carries a `payment_url`. Stripe's `checkout.session.completed` webhook
   * activates it: **Active** if its start has passed, **Scheduled** if not. An organisation
   * registered in the UK pays VAT at 20% on top, as a separate line on the Stripe page. Stripe will
   * not take a card payment below its minimum for the currency (for example £0.30, US$0.50 or
   * €0.50): such an offer is refused with `E1`.
   *
   * **Paying from balance** (`payment_method=B`): the offer's price is deducted at once, from the
   * balance of the offer's own mode (TEST and LIVE balances are separate). Compare your balance
   * with `estimated_cost` from the price estimate, never `price_estimate`.
   *
   * There is no `currency` parameter: every offer is priced and charged in your organisation's
   * billing currency, named in the response.
   *
   * @returns S1: Offer created: payment link issued (`E`), or Active/Scheduled if paid from balance
   * (`B`). E2: The image failed automated content moderation: nothing created. Choose a different
   * image. E3: Your balance (the API key owner's, in the offer's mode) is less than the offer's
   * cost (`payment_method=B` only). LIVE: top up in the Ad Portal and retry. TEST: add free test
   * funds with [POST /balance/test-funds](https://www.agilis.dating/api-doc#testFundsSection) (MCP:
   * `add_test_funds`; no card, nothing charged) and retry. LIVE message: "Your balance is
   * insufficient. Please top up and try again." TEST message: "Your Test balance is insufficient.
   * Add free test funds with POST /balance/test-funds (MCP: add_test_funds) or in the Ad Portal
   * under Balance, then try again." (see [Add Test
   * Funds](https://www.agilis.dating/api-doc#testFundsSection)). E17: LIVE only: this would go over
   * one of your organisation's spending limits (for one listing, a day or a month, the
   * organisation's or the API key owner's own). Nothing was created or charged. `limit` gives
   * `applies_to` (`organisation` or `person`), `period` (`listing`, `day` or `month`), `amount`,
   * `spent`, `price`, `currency`, `resets_at` (UTC, `null` for one listing) and `time_zone`. An Org
   * Admin sets limits in the Ad Portal under Settings. A dry run returns the same.
   *
   * @throws {@link Offers.CreateOfferError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOffer(
    request: Offers.CreateOfferRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersResponse, Offers.CreateOfferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/offers"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [{ name: "dry_run", value: request.dryRun, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "text", name: "category_id", value: request.categoryId, schema: s.int() },
            { kind: "text", name: "title", value: request.title, schema: s.string() },
            { kind: "text", name: "description", value: request.description, schema: s.string() },
            {
              kind: "text",
              name: "push_notification_title",
              value: request.pushNotificationTitle,
              schema: s.string(),
            },
            {
              kind: "text",
              name: "push_notification_message",
              value: request.pushNotificationMessage,
              schema: s.string(),
            },
            { kind: "text", name: "url", value: request.url, schema: s.string() },
            { kind: "file", name: "image", value: request.image },
            { kind: "text", name: "location", value: request.location, schema: s.array(s.float64()) },
            { kind: "text", name: "radius", value: request.radius, schema: s.int() },
            { kind: "text", name: "start_datetime", value: request.startDatetime, schema: s.dateTime() },
            { kind: "text", name: "expiry_datetime", value: request.expiryDatetime, schema: s.dateTime() },
            {
              kind: "text",
              name: "payment_method",
              value: request.paymentMethod,
              schema: paymentMethodAgilisAdvertisingRestApiOffersSchema,
            },
            {
              kind: "text",
              name: "environment",
              value: request.environment,
              schema: environmentCreateOfferSchema,
            },
            {
              kind: "text",
              name: "terms_and_conditions",
              value: request.termsAndConditions,
              schema: s.optional(s.string()),
            },
            {
              kind: "text",
              name: "advertised_name",
              value: request.advertisedName,
              schema: s.optional(s.string()),
            },
            {
              kind: "text",
              name: "button_preset",
              value: request.buttonPreset,
              schema: s.optional(s.lazy(() => buttonPresetSchema)),
            },
            { kind: "text", name: "button_text", value: request.buttonText, schema: s.optional(s.string()) },
            {
              kind: "text",
              name: "gender",
              value: request.gender,
              schema: s.optional(s.array(s.lazy(() => genderAllSchema))),
            },
            {
              kind: "text",
              name: "interests",
              value: request.interests,
              schema: s.optional(s.array(s.int())),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: offersResponseSchema },
        errorFactory: Offers.CreateOfferError,
      },
      options,
    );
  }

  /**
   * Delete Offer
   *
   * @remarks
   * Deletes an offer belonging to the authenticated account, in your API key's mode (an offer of
   * the other mode is not found).
   *
   * **Awaiting Payment:** the offer's Stripe payment page is closed first, so it can no longer be
   * paid. If Stripe reports that the payment has just been completed, or the page cannot be closed,
   * nothing is deleted (`E6`, `E7` below).
   *
   * **Paid offers** (Active, Scheduled or Paused): the offer's Unused Time is credited to your
   * balance in the offer's own mode. Unused Time is the part of the scheduled period in which the
   * offer did not run: the time from the deletion to the scheduled end, plus any time it spent
   * paused. An offer deleted before it starts is credited in full. The credit is net of VAT and
   * goes to your balance, never back to a card.
   *
   * @returns S1: Offer deleted successfully.
   *
   * @throws {@link Offers.DeleteOfferError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOffer(
    request: Offers.DeleteOfferRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersResponseDeleteOffer, Offers.DeleteOfferError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/offers/{offer_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "offer_id", value: request.offerId, schema: s.int() }],
        query: [{ name: "dry_run", value: request.dryRun, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offersResponseDeleteOfferSchema },
        errorFactory: Offers.DeleteOfferError,
      },
      options,
    );
  }

  /**
   * Offer Price Estimate
   *
   * @remarks
   * Calculates what an offer will cost before it is created: its size in Ad Units (duration in
   * hours × the number of Agilis users it would reach) and what those units cost in money. Only
   * active, non-banned accounts are counted. Pass the same `gender` and `interests` values you
   * intend to create the offer with, otherwise the estimate will be higher than the amount actually
   * charged.
   *
   * `price_estimate` is a number of **Ad Units**, not money. `estimated_cost` is the **money** the
   * offer will cost, and is the figure to compare with your balance.
   *
   * There is no `currency` parameter: the estimate is always in your organisation's billing
   * currency, named in the response's `currency` field.
   *
   * @returns S1: Estimate calculated successfully.
   *
   * @throws {@link Offers.EstimateOfferPriceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  estimateOfferPrice(
    request: Offers.EstimateOfferPriceRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersPriceEstimateResponse, Offers.EstimateOfferPriceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/offers/price-estimate"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: offersPriceEstimateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: offersPriceEstimateResponseSchema },
        errorFactory: Offers.EstimateOfferPriceError,
      },
      options,
    );
  }

  /**
   * View an Offer
   *
   * @remarks
   * Returns one offer, with the same fields as an item of `GET /offers`, in your API key's mode. An
   * Org Admin's key can read any offer in the organisation; other keys read their own offers. Read
   * only: offers cannot be edited.
   *
   * @returns Offer returned.
   *
   * @throws {@link Offers.GetOfferError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOffer(
    request: Offers.GetOfferRequest,
    options?: RequestOptions,
  ): ApiPromise<Offer, Offers.GetOfferError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/offers/{offer_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "offer_id", value: request.offerId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offerSchema },
        errorFactory: Offers.GetOfferError,
      },
      options,
    );
  }

  /**
   * View Offer Analytics
   *
   * @remarks
   * Returns view and click metrics for a specific offer over the requested time interval: the
   * totals, the same figures for each day, and who responded by age group and gender. The offer
   * must belong to the account that owns the API key and be in the key's mode. These are the
   * figures the Ad Portal's Analytics page shows. Agilis does not know whether a click led to a
   * sale, a booking or a visit.
   *
   * @returns Analytics returned successfully.
   *
   * @throws {@link Offers.GetOfferAnalyticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOfferAnalytics(
    request: Offers.GetOfferAnalyticsRequest,
    options?: RequestOptions,
  ): ApiPromise<OfferAnalytics, Offers.GetOfferAnalyticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/offers/{offer_id}/analytics"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "offer_id", value: request.offerId, schema: s.int() }],
        query: [{ name: "interval", value: request.interval, schema: intervalSchema }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offerAnalyticsSchema },
        errorFactory: Offers.GetOfferAnalyticsError,
      },
      options,
    );
  }

  /**
   * Category List
   *
   * @remarks
   * Returns all active categories available to the organisation that owns the API key. It is
   * typically called before creating an offer, because offer creation requires a valid category ID
   * returned by this endpoint.
   *
   * @returns Categories retrieved successfully.
   *
   * @throws {@link Offers.ListCategoriesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCategories(options?: RequestOptions): ApiPromise<CategoriesResponse, Offers.ListCategoriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/categories"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: categoriesResponseSchema },
        errorFactory: Offers.ListCategoriesError,
      },
      options,
    );
  }

  /**
   * Interest List
   *
   * @remarks
   * Returns the interests available for offer targeting. Call it before creating an offer if you
   * intend to use the optional `interests` array, which restricts the offer to users who have
   * selected at least one of the interests supplied.
   *
   * @returns Interests retrieved successfully.
   *
   * @throws {@link Offers.ListInterestsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInterests(options?: RequestOptions): ApiPromise<InterestsResponse, Offers.ListInterestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/interests"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: interestsResponseSchema },
        errorFactory: Offers.ListInterestsError,
      },
      options,
    );
  }

  /**
   * View Offers
   *
   * @remarks
   * Returns a **paginated** list of offers created by the authenticated advertiser for the
   * requested environment, newest first. Offers whose image was rejected by content moderation are
   * never created, so they are not returned, and deleted offers are excluded. Page through results
   * with `limit` and `cursor`.
   *
   * @returns Page returned (empty `data` array if none match).
   *
   * @throws {@link Offers.ListOffersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOffers(
    request: Offers.ListOffersRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersResponseListOffers, Offers.ListOffersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/offers"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [
          { name: "environment", value: request.environment, schema: environmentListOffersSchema },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "offer_status",
            value: request.offerStatus,
            schema: s.optional(s.lazy(() => offerStatusSchema)),
          },
          { name: "created_after", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "created_before", value: request.createdBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offersResponseListOffersSchema },
        errorFactory: Offers.ListOffersError,
      },
      options,
    );
  }

  /**
   * Pause Offer
   *
   * @remarks
   * Pauses a running offer. The offer must belong to the account that owns the API key and be in
   * the key's mode (TEST or LIVE). Any other offer returns HTTP 401 with `E1`. Time spent paused is
   * Unused Time: it is credited to your balance if you later delete the offer.
   *
   * @returns S1: Offer paused successfully. E2: Offer has already ended. E3: Offer is already
   * paused. E5: Offer is awaiting payment.
   *
   * @throws {@link Offers.PauseOfferError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseOffer(
    request: Offers.PauseOfferRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersPauseResponse, Offers.PauseOfferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/offers/{offer_id}/pause"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "offer_id", value: request.offerId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offersPauseResponseSchema },
        errorFactory: Offers.PauseOfferError,
      },
      options,
    );
  }

  /**
   * Resume Offer
   *
   * @remarks
   * Resumes a paused offer. The offer must belong to the account that owns the API key and be in
   * the key's mode. Any other offer returns HTTP 401 with `E1`.
   *
   * @returns S2: Offer resumed successfully. E2: Offer has already ended. E4: Offer is already
   * running. E5: Offer is awaiting payment.
   *
   * @throws {@link Offers.ResumeOfferError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgilisDatingError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeOffer(
    request: Offers.ResumeOfferRequest,
    options?: RequestOptions,
  ): ApiPromise<OffersResumeResponse, Offers.ResumeOfferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/offers/{offer_id}/resume"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "offer_id", value: request.offerId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: offersResumeResponseSchema },
        errorFactory: Offers.ResumeOfferError,
      },
      options,
    );
  }
}

export namespace Offers {
  export class AddTestFundsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddTestFundsError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateOfferRequest = {
    /**
     * Optional. `true` runs every check a real create makes, image moderation included, and gives
     * the same answer, or the same refusal, that the create would. On success it says what the
     * offer would cost and how it would be paid (`price`, `matching_members`, and `balance` and
     * `balance_after`, your own balance before and after, or `card_amount`), marked `dry_run:
     * true`. Nothing is created, stored or charged, and no `Idempotency-Key` is needed.
     */
    dryRun?: boolean;
    /**
     * A unique value you generate per offer (for example a UUID v4). Replaying the same key safely
     * retries the request without creating a duplicate offer or a second Stripe payment; the
     * original response, including any `payment_url`, is returned verbatim. Missing: HTTP 400 /
     * `E1`.
     */
    idempotencyKey: string;
    /** A valid category ID from the Category List API. Example: `1` */
    categoryId: number;
    /** Up to 40 characters. Example: `"20% off summer sale"` */
    title: string;
    /** Up to 500 characters. Example: `"Discount valid through July"` */
    description: string;
    /**
     * The title of the notification sent to members who chose to get offer notifications, shown on
     * their lock screen as you write it (it is not translated). 5 to 50 characters. Missing: `E10`;
     * too short: `E11`; too long: `E12`; refused by content moderation: `E13`. Example: `"20% off
     * this summer"`
     */
    pushNotificationTitle: string;
    /**
     * The notification's message, under the title. 5 to 150 characters; phones cut it at about 100,
     * so keep it short. Same return codes as `push_notification_title`. Example: `"Show this at the
     * till for 20% off everything until the end of July."`
     */
    pushNotificationMessage: string;
    /** Your offer page. Example: `"https://advertiseroffer.com"` */
    url: string;
    /**
     * JPG, PNG or GIF, maximum 5 MB, sent as a binary file stream. Recommended size: `1080x1080px`
     */
    image: FileInput;
    /** Latitude and longitude as two values. Example: `[51.5074, -0.1278]` */
    location: number[];
    /** Radius in miles, minimum 5, maximum 30. Example: `10` */
    radius: number;
    /**
     * ISO 8601, UTC. Now or later: a start more than 60 seconds before now (UTC) is refused with
     * `E1`. Example: `"2027-07-10T08:00:00Z"`
     */
    startDatetime: Date;
    /**
     * ISO 8601, UTC; at least 60 seconds after `start_datetime`. Example: `"2027-07-12T20:30:00Z"`
     */
    expiryDatetime: Date;
    /**
     * `E` = Stripe payment link by email; `B` = deduct from your own balance: the balance of the
     * person who owns the API key, in the offer's mode (TEST and LIVE balances are separate). The
     * Organisation balance in the Ad Portal is everyone's balances added together, not a shared
     * wallet. For `E`, an organisation registered in the UK is charged VAT at 20% on top, as a
     * separate line on the Stripe payment page. The offer's price and balance stay net of VAT.
     */
    paymentMethod: PaymentMethodAgilisAdvertisingRestApiOffers;
    /**
     * `TEST` or `LIVE`, in capitals. Must be your API key's own mode: a `pk_live_` key creates LIVE
     * offers only, a `pk_test_` key TEST offers only.
     */
    environment: EnvironmentCreateOffer;
    /** Up to 500 characters. Example: `"Valid online only."` */
    termsAndConditions?: string;
    /**
     * The business name members see on the offer instead of your organisation's trading name — for
     * example when an agency advertises for a client. Up to 100 characters; must not start with
     * http://, https:// or www.; no HTML or line breaks. Omit or send empty to show your trading
     * name. You must be authorised by the business you name. Invoices and analytics stay in your
     * organisation's name. Example: `"Brighton Bakehouse"`
     */
    advertisedName?: string;
    /**
     * The words on the offer's button in the Agilis apps and web app: `claim_offer` (Claim Offer,
     * the default when omitted or empty), `visit_website` (Visit our website), `install_app`
     * (Install our app), `book_now` (Book now), `get_directions` (Get directions) or `custom` (your
     * own words, in `button_text`). Ready-made texts are shown in each member's app language.
     * Whatever the text, the button opens your `url`. Any other value: `E14`. Example: `"book_now"`
     */
    buttonPreset?: ButtonPreset;
    /**
     * Your own button text: required when `button_preset` is `custom`, ignored otherwise. Plain
     * text on one line, 1 to 20 characters after trimming, shown exactly as you write it in every
     * language (it is not translated). Missing, empty, with a line break or with HTML: `E15`; over
     * 20 characters: `E16`. Example: `"Show this at the bar"`
     */
    buttonText?: string;
    /**
     * Target specific genders. One or more of `Male`, `Female`, `Non-binary`, `All`. Omitting the
     * field, or including `All`, reaches every gender. Narrowing this reduces the audience and
     * therefore the price. Example: `["Male", "Female"]`
     */
    gender?: GenderAll[];
    /**
     * Target users by interest, using ids from `GET /interests`. A user matches if they share
     * **any** of the interests supplied. Omitting the field applies no interest filter. Narrowing
     * this reduces the audience and therefore the price. Example: `[3, 7]`
     */
    interests?: number[];
  };

  export class CreateOfferError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"returnCode5", ReturnCode>
      | Declared<"returnCode6", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOfferError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 422, kind: "returnCode5", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode6", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteOfferRequest = {
    /** Path parameter. Example: `45` */
    offerId: number;
    /**
     * Optional. `true` answers with what deleting would do, including the Unused Time `refund` it
     * would credit, marked `dry_run: true`. Nothing is deleted.
     */
    dryRun?: boolean;
  };

  export class DeleteOfferError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOfferError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 409, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type EstimateOfferPriceRequest = {
    body: OffersPriceEstimateRequest;
  };

  export class EstimateOfferPriceError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<EstimateOfferPriceError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type GetOfferRequest = {
    /** Path parameter. Example: `45` */
    offerId: number;
  };

  export class GetOfferError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOfferError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 404, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetOfferAnalyticsRequest = {
    /** Path parameter. Example: `45` */
    offerId: number;
    /**
     * One of `24h`, `7d`, `30d`, `60d`, `90d` or `all`. The period runs back from now: `7d` is the
     * last 7 × 24 hours.
     */
    interval: Interval;
  };

  export class GetOfferAnalyticsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOfferAnalyticsError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class ListCategoriesError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCategoriesError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class ListInterestsError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInterestsError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListOffersRequest = {
    /**
     * `test` or `live` (case-insensitive). Must be your API key's own mode. Example:
     * `/offers?environment=test`
     */
    environment: EnvironmentListOffers;
    /** Page size. Default `20`, maximum `100`. */
    limit?: number;
    /** Opaque token from the previous page's `next_cursor`. Omit for the first page. */
    cursor?: string;
    /** Lifecycle filter: `awaiting_payment`, `active`, `paused` or `ended` (case-insensitive). */
    offerStatus?: OfferStatus;
    /** ISO 8601, UTC. Offers created at or after this time. */
    createdAfter?: Date;
    /** ISO 8601, UTC. Offers created at or before this time. */
    createdBefore?: Date;
  };

  export const listOffersRequestSchema: Schema<ListOffersRequest> = s.lazySchema(() =>
    s.object<ListOffersRequest>({
      environment: environmentListOffersSchema,
      limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      cursor: s.optional(s.string()),
      offerStatus: s.optional(s.lazy(() => offerStatusSchema)),
      createdAfter: s.optional(s.dateTime()),
      createdBefore: s.optional(s.dateTime()),
    }),
  );

  export class ListOffersError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Declared<"returnCode3", ReturnCode>
      | Declared<"returnCode4", ReturnCode>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOffersError> = [
      { on: 400, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 401, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 403, kind: "returnCode3", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode4", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PauseOfferRequest = {
    /** Path parameter. Example: `45` */
    offerId: number;
  };

  export class PauseOfferError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<PauseOfferError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }

  export type ResumeOfferRequest = {
    /** Path parameter. Example: `45` */
    offerId: number;
  };

  export class ResumeOfferError extends ApiError {
    declare readonly payload:
      | Declared<"returnCode", ReturnCode>
      | Declared<"returnCode2", ReturnCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeOfferError> = [
      { on: 401, kind: "returnCode", decode: { kind: "json", schema: returnCodeSchema } },
      { on: 429, kind: "returnCode2", decode: { kind: "json", schema: returnCodeSchema } },
    ];
  }
}
