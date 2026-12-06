<!-- Generated file — do not edit; regenerated with the SDK. -->

# Offers — operations

Accessor: `client.offers` · Source: `src/resources/offers.ts` · 11 operations · Request and error types: namespace `Offers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agilis-dating`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTestFunds

- **Signature**: `addTestFunds(options?: RequestOptions): ApiPromise<BalanceTestFundsResponse, Offers.AddTestFundsError>`
- **Wire**: `POST /balance/test-funds`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BalanceTestFundsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.AddTestFundsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [403] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `BalanceTestFundsResponse` | `balanceTestFundsResponseSchema` | `src/models/balance-test-funds-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### createOffer

- **Signature**: `createOffer(request: Offers.CreateOfferRequest, options?: RequestOptions): ApiPromise<OffersResponse, Offers.CreateOfferError>`
- **Wire**: `POST /offers`
- **Auth**: `apiKey`
- **Request body**: `multipart/form-data` — every field marked `form`. `image` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **Returns**: `OffersResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.CreateOfferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [409] `ReturnCode` · `"returnCode5"` [422] `ReturnCode` · `"returnCode6"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.CreateOfferRequest` (21):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dryRun` | `query` | `dry_run` | `boolean` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `categoryId` | `form` | `category_id` | `number` | yes |
| `title` | `form` | — | `string` | yes |
| `description` | `form` | — | `string` | yes |
| `pushNotificationTitle` | `form` | `push_notification_title` | `string` | yes |
| `pushNotificationMessage` | `form` | `push_notification_message` | `string` | yes |
| `url` | `form` | — | `string` | yes |
| `image` | `form` | — | `FileInput` | yes |
| `location` | `form` | — | `number[]` | yes |
| `radius` | `form` | — | `number` | yes |
| `startDatetime` | `form` | `start_datetime` | `Date` (date-time) | yes |
| `expiryDatetime` | `form` | `expiry_datetime` | `Date` (date-time) | yes |
| `paymentMethod` | `form` | `payment_method` | `PaymentMethodAgilisAdvertisingRestApiOffers` | yes |
| `environment` | `form` | — | `EnvironmentCreateOffer` | yes |
| `termsAndConditions` | `form` | `terms_and_conditions` | `string` | no |
| `advertisedName` | `form` | `advertised_name` | `string` | no |
| `buttonPreset` | `form` | `button_preset` | `ButtonPreset` | no |
| `buttonText` | `form` | `button_text` | `string` | no |
| `gender` | `form` | — | `GenderAll[]` | no |
| `interests` | `form` | — | `number[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentMethodAgilisAdvertisingRestApiOffers` | `paymentMethodAgilisAdvertisingRestApiOffersSchema` | `src/models/payment-method-agilis-advertising-rest-api-offers.ts` |
| `EnvironmentCreateOffer` | `environmentCreateOfferSchema` | `src/models/environment-create-offer.ts` |
| `ButtonPreset` | `buttonPresetSchema` | `src/models/button-preset.ts` |
| `GenderAll` | `genderAllSchema` | `src/models/gender-all.ts` |
| `OffersResponse` | `offersResponseSchema` | `src/models/offers-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### deleteOffer

- **Signature**: `deleteOffer(request: Offers.DeleteOfferRequest, options?: RequestOptions): ApiPromise<OffersResponseDeleteOffer, Offers.DeleteOfferError>`
- **Wire**: `DELETE /offers/{offer_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OffersResponseDeleteOffer`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.DeleteOfferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [409] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.DeleteOfferRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offerId` | `path` | `offer_id` | `number` | yes |
| `dryRun` | `query` | `dry_run` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OffersResponseDeleteOffer` | `offersResponseDeleteOfferSchema` | `src/models/offers-response-delete-offer.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### estimateOfferPrice

- **Signature**: `estimateOfferPrice(request: Offers.EstimateOfferPriceRequest, options?: RequestOptions): ApiPromise<OffersPriceEstimateResponse, Offers.EstimateOfferPriceError>`
- **Wire**: `POST /offers/price-estimate`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OffersPriceEstimateResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.EstimateOfferPriceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.EstimateOfferPriceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OffersPriceEstimateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OffersPriceEstimateRequest` | `offersPriceEstimateRequestSchema` | `src/models/offers-price-estimate-request.ts` |
| `OffersPriceEstimateResponse` | `offersPriceEstimateResponseSchema` | `src/models/offers-price-estimate-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getOffer

- **Signature**: `getOffer(request: Offers.GetOfferRequest, options?: RequestOptions): ApiPromise<Offer, Offers.GetOfferError>`
- **Wire**: `GET /offers/{offer_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Offer`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.GetOfferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [404] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.GetOfferRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offerId` | `path` | `offer_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Offer` | `offerSchema` | `src/models/offer.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### getOfferAnalytics

- **Signature**: `getOfferAnalytics(request: Offers.GetOfferAnalyticsRequest, options?: RequestOptions): ApiPromise<OfferAnalytics, Offers.GetOfferAnalyticsError>`
- **Wire**: `GET /offers/{offer_id}/analytics`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OfferAnalytics`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.GetOfferAnalyticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.GetOfferAnalyticsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offerId` | `path` | `offer_id` | `number` | yes |
| `interval` | `query` | — | `Interval` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `OfferAnalytics` | `offerAnalyticsSchema` | `src/models/offer-analytics.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listCategories

- **Signature**: `listCategories(options?: RequestOptions): ApiPromise<CategoriesResponse, Offers.ListCategoriesError>`
- **Wire**: `GET /categories`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CategoriesResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.ListCategoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CategoriesResponse` | `categoriesResponseSchema` | `src/models/categories-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listInterests

- **Signature**: `listInterests(options?: RequestOptions): ApiPromise<InterestsResponse, Offers.ListInterestsError>`
- **Wire**: `GET /interests`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InterestsResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.ListInterestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InterestsResponse` | `interestsResponseSchema` | `src/models/interests-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### listOffers

- **Signature**: `listOffers(request: Offers.ListOffersRequest, options?: RequestOptions): ApiPromise<OffersResponseListOffers, Offers.ListOffersError>`
- **Wire**: `GET /offers`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OffersResponseListOffers`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.ListOffersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [400] `ReturnCode` · `"returnCode2"` [401] `ReturnCode` · `"returnCode3"` [403] `ReturnCode` · `"returnCode4"` [429] `ReturnCode` · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.ListOffersRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `environment` | `query` | — | `EnvironmentListOffers` | yes |
| `limit` | `query` | — | `number` | no |
| `cursor` | `query` | — | `string` | no |
| `offerStatus` | `query` | `offer_status` | `OfferStatus` | no |
| `createdAfter` | `query` | `created_after` | `Date` (date-time) | no |
| `createdBefore` | `query` | `created_before` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnvironmentListOffers` | `environmentListOffersSchema` | `src/models/environment-list-offers.ts` |
| `OfferStatus` | `offerStatusSchema` | `src/models/offer-status.ts` |
| `OffersResponseListOffers` | `offersResponseListOffersSchema` | `src/models/offers-response-list-offers.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### pauseOffer

- **Signature**: `pauseOffer(request: Offers.PauseOfferRequest, options?: RequestOptions): ApiPromise<OffersPauseResponse, Offers.PauseOfferError>`
- **Wire**: `POST /offers/{offer_id}/pause`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OffersPauseResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.PauseOfferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.PauseOfferRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offerId` | `path` | `offer_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OffersPauseResponse` | `offersPauseResponseSchema` | `src/models/offers-pause-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

### resumeOffer

- **Signature**: `resumeOffer(request: Offers.ResumeOfferRequest, options?: RequestOptions): ApiPromise<OffersResumeResponse, Offers.ResumeOfferError>`
- **Wire**: `POST /offers/{offer_id}/resume`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OffersResumeResponse`
- **Error**: `AgilisDatingError` with `kind: "api"`, an instance of `Offers.ResumeOfferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"returnCode"` [401] `ReturnCode` · `"returnCode2"` [429] `ReturnCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offers.ResumeOfferRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offerId` | `path` | `offer_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OffersResumeResponse` | `offersResumeResponseSchema` | `src/models/offers-resume-response.ts` |
| `ReturnCode` | `returnCodeSchema` | `src/models/return-code.ts` |

