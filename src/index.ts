export { AgilisDatingClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Events } from "./resources/events.js";
export { Offers } from "./resources/offers.js";
export { Webhooks } from "./resources/webhooks.js";

export { AgeGroup, ageGroupSchema } from "./models/age-group.js";
export {
  balanceTestFundsResponseSchema,
  type BalanceTestFundsResponse,
} from "./models/balance-test-funds-response.js";
export { balanceLowRequestSchema, type BalanceLowRequest } from "./models/balance-low-request.js";
export {
  balanceToppedUpRequestSchema,
  type BalanceToppedUpRequest,
} from "./models/balance-topped-up-request.js";
export { byDaySchema, type ByDay } from "./models/by-day.js";
export { byGenderSchema, type ByGender } from "./models/by-gender.js";
export { categoriesResponseSchema, type CategoriesResponse } from "./models/categories-response.js";
export { categorySchema, type Category } from "./models/category.js";
export { clicksSchema, type Clicks } from "./models/clicks.js";
export { cropSchema, type Crop } from "./models/crop.js";
export { dataSchema, type Data } from "./models/data.js";
export {
  dataBalanceLowRequestSchema,
  type DataBalanceLowRequest,
} from "./models/data-balance-low-request.js";
export {
  dataBalanceToppedUpRequestSchema,
  type DataBalanceToppedUpRequest,
} from "./models/data-balance-topped-up-request.js";
export {
  dataEventPublishedRequestSchema,
  type DataEventPublishedRequest,
} from "./models/data-event-published-request.js";
export {
  dataEventRescheduledRequestSchema,
  type DataEventRescheduledRequest,
} from "./models/data-event-rescheduled-request.js";
export {
  dataEventUpdatedRequestSchema,
  type DataEventUpdatedRequest,
} from "./models/data-event-updated-request.js";
export {
  dataInvoiceCreatedRequestSchema,
  type DataInvoiceCreatedRequest,
} from "./models/data-invoice-created-request.js";
export {
  dataOfferCreatedRequestSchema,
  type DataOfferCreatedRequest,
} from "./models/data-offer-created-request.js";
export {
  dataOfferPausedRequestSchema,
  type DataOfferPausedRequest,
} from "./models/data-offer-paused-request.js";
export {
  dataOfferPaymentFailedRequestSchema,
  type DataOfferPaymentFailedRequest,
} from "./models/data-offer-payment-failed-request.js";
export {
  dataOfferPaymentSucceededRequestSchema,
  type DataOfferPaymentSucceededRequest,
} from "./models/data-offer-payment-succeeded-request.js";
export {
  dataOfferResumedRequestSchema,
  type DataOfferResumedRequest,
} from "./models/data-offer-resumed-request.js";
export {
  dataTermsVersionIssuedRequestSchema,
  type DataTermsVersionIssuedRequest,
} from "./models/data-terms-version-issued-request.js";
export {
  dataWithObjectAsEventDataSchema,
  type DataWithObjectAsEventData,
} from "./models/data-with-object-as-event-data.js";
export {
  dataWithObjectAsOfferDataSchema,
  type DataWithObjectAsOfferData,
} from "./models/data-with-object-as-offer-data.js";
export {
  dataWithUnusedTimeCreditedSchema,
  type DataWithUnusedTimeCredited,
} from "./models/data-with-unused-time-credited.js";
export { datumSchema, type Datum } from "./models/datum.js";
export {
  datumWebhookEventsResponseSchema,
  type DatumWebhookEventsResponse,
} from "./models/datum-webhook-events-response.js";
export { deliverySchema, type Delivery } from "./models/delivery.js";
export { deliveryDatumSchema, type DeliveryDatum } from "./models/delivery-datum.js";
export { demographicsSchema, type Demographics } from "./models/demographics.js";
export { EnabledEvent, enabledEventSchema } from "./models/enabled-event.js";
export {
  EnvironmentAgilisAdvertisingRestApiOffers,
  environmentAgilisAdvertisingRestApiOffersSchema,
} from "./models/environment-agilis-advertising-rest-api-offers.js";
export { eventSchema, type Event } from "./models/event.js";
export {
  eventCategoriesResponseSchema,
  type EventCategoriesResponse,
} from "./models/event-categories-response.js";
export { eventConfigResponseSchema, type EventConfigResponse } from "./models/event-config-response.js";
export {
  eventCurrenciesResponseSchema,
  type EventCurrenciesResponse,
} from "./models/event-currencies-response.js";
export { eventCancelledRequestSchema, type EventCancelledRequest } from "./models/event-cancelled-request.js";
export { eventDeletedRequestSchema, type EventDeletedRequest } from "./models/event-deleted-request.js";
export { eventEndedRequestSchema, type EventEndedRequest } from "./models/event-ended-request.js";
export { eventPublishedRequestSchema, type EventPublishedRequest } from "./models/event-published-request.js";
export {
  eventRescheduledRequestSchema,
  type EventRescheduledRequest,
} from "./models/event-rescheduled-request.js";
export { eventUpdatedRequestSchema, type EventUpdatedRequest } from "./models/event-updated-request.js";
export { eventDataSchema, type EventData } from "./models/event-data.js";
export {
  eventsAnalyticsResponseSchema,
  type EventsAnalyticsResponse,
} from "./models/events-analytics-response.js";
export { eventsCancelResponseSchema, type EventsCancelResponse } from "./models/events-cancel-response.js";
export { eventsPreviewResponseSchema, type EventsPreviewResponse } from "./models/events-preview-response.js";
export {
  eventsRescheduleRequestSchema,
  type EventsRescheduleRequest,
} from "./models/events-reschedule-request.js";
export {
  eventsRescheduleResponseSchema,
  type EventsRescheduleResponse,
} from "./models/events-reschedule-response.js";
export { eventsResponseSchema, type EventsResponse } from "./models/events-response.js";
export {
  eventsResponseDeleteEventSchema,
  type EventsResponseDeleteEvent,
} from "./models/events-response-delete-event.js";
export {
  eventsResponseEditEventSchema,
  type EventsResponseEditEvent,
} from "./models/events-response-edit-event.js";
export {
  eventsResponseListEventsSchema,
  type EventsResponseListEvents,
} from "./models/events-response-list-events.js";
export { ExpiresIn, expiresInSchema } from "./models/expires-in.js";
export { For, forSchema } from "./models/for.js";
export { Gender, genderSchema } from "./models/gender.js";
export { GenderAll, genderAllSchema } from "./models/gender-all.js";
export { groupSchema, type Group } from "./models/group.js";
export { imageSchema, type Image } from "./models/image.js";
export {
  imageAgilisAdvertisingRestApiReferenceSchema,
  type ImageAgilisAdvertisingRestApiReference,
} from "./models/image-agilis-advertising-rest-api-reference.js";
export { interestSchema, type Interest } from "./models/interest.js";
export { interestsResponseSchema, type InterestsResponse } from "./models/interests-response.js";
export { invoiceCreatedRequestSchema, type InvoiceCreatedRequest } from "./models/invoice-created-request.js";
export { metricsSchema, type Metrics } from "./models/metrics.js";
export {
  metricsAgilisAdvertisingRestApiOffersSchema,
  type MetricsAgilisAdvertisingRestApiOffers,
} from "./models/metrics-agilis-advertising-rest-api-offers.js";
export { objectModelSchema, type ObjectModel } from "./models/object-model.js";
export { offerSchema, type Offer } from "./models/offer.js";
export { offerAnalyticsSchema, type OfferAnalytics } from "./models/offer-analytics.js";
export { offerCreatedRequestSchema, type OfferCreatedRequest } from "./models/offer-created-request.js";
export { offerDeletedRequestSchema, type OfferDeletedRequest } from "./models/offer-deleted-request.js";
export { offerDisabledRequestSchema, type OfferDisabledRequest } from "./models/offer-disabled-request.js";
export { offerEnabledRequestSchema, type OfferEnabledRequest } from "./models/offer-enabled-request.js";
export { offerEndedRequestSchema, type OfferEndedRequest } from "./models/offer-ended-request.js";
export { offerPausedRequestSchema, type OfferPausedRequest } from "./models/offer-paused-request.js";
export {
  offerPaymentFailedRequestSchema,
  type OfferPaymentFailedRequest,
} from "./models/offer-payment-failed-request.js";
export {
  offerPaymentSucceededRequestSchema,
  type OfferPaymentSucceededRequest,
} from "./models/offer-payment-succeeded-request.js";
export { offerResumedRequestSchema, type OfferResumedRequest } from "./models/offer-resumed-request.js";
export { offerStartedRequestSchema, type OfferStartedRequest } from "./models/offer-started-request.js";
export { offerDataSchema, type OfferData } from "./models/offer-data.js";
export { offersPauseResponseSchema, type OffersPauseResponse } from "./models/offers-pause-response.js";
export {
  offersPriceEstimateRequestSchema,
  type OffersPriceEstimateRequest,
} from "./models/offers-price-estimate-request.js";
export {
  offersPriceEstimateResponseSchema,
  type OffersPriceEstimateResponse,
} from "./models/offers-price-estimate-response.js";
export { offersResponseSchema, type OffersResponse } from "./models/offers-response.js";
export {
  offersResponseDeleteOfferSchema,
  type OffersResponseDeleteOffer,
} from "./models/offers-response-delete-offer.js";
export {
  offersResponseListOffersSchema,
  type OffersResponseListOffers,
} from "./models/offers-response-list-offers.js";
export { offersResumeResponseSchema, type OffersResumeResponse } from "./models/offers-resume-response.js";
export { pageSchema, type Page } from "./models/page.js";
export { PausedBy, pausedBySchema } from "./models/paused-by.js";
export {
  PaymentMethodAgilisAdvertisingRestApiWebhooks,
  paymentMethodAgilisAdvertisingRestApiWebhooksSchema,
} from "./models/payment-method-agilis-advertising-rest-api-webhooks.js";
export { Reason, reasonSchema } from "./models/reason.js";
export { requestSchema, type Request } from "./models/request.js";
export {
  requestWithSourceAsSourceSchema,
  type RequestWithSourceAsSource,
} from "./models/request-with-source-as-source.js";
export { ResumedBy, resumedBySchema } from "./models/resumed-by.js";
export { returnCodeSchema, type ReturnCode } from "./models/return-code.js";
export { returnCodeErrorSchema, type ReturnCodeError } from "./models/return-code-error.js";
export { Source, sourceSchema } from "./models/source.js";
export { Status, statusSchema } from "./models/status.js";
export {
  termsVersionIssuedRequestSchema,
  type TermsVersionIssuedRequest,
} from "./models/terms-version-issued-request.js";
export { Type, typeSchema } from "./models/type.js";
export { viewsSchema, type Views } from "./models/views.js";
export {
  webhookEndpointsRequestSchema,
  type WebhookEndpointsRequest,
} from "./models/webhook-endpoints-request.js";
export {
  webhookEndpointsRequestUpdateWebhookEndpointSchema,
  type WebhookEndpointsRequestUpdateWebhookEndpoint,
} from "./models/webhook-endpoints-request-update-webhook-endpoint.js";
export {
  webhookEndpointsResponseSchema,
  type WebhookEndpointsResponse,
} from "./models/webhook-endpoints-response.js";
export {
  webhookEndpointsResponseWithIdSchema,
  type WebhookEndpointsResponseWithId,
} from "./models/webhook-endpoints-response-with-id.js";
export {
  webhookEndpointsResponseCreateWebhookEndpointSchema,
  type WebhookEndpointsResponseCreateWebhookEndpoint,
} from "./models/webhook-endpoints-response-create-webhook-endpoint.js";
export {
  webhookEndpointsResponseDeleteWebhookEndpointSchema,
  type WebhookEndpointsResponseDeleteWebhookEndpoint,
} from "./models/webhook-endpoints-response-delete-webhook-endpoint.js";
export {
  webhookEndpointsRollSecretRequestSchema,
  type WebhookEndpointsRollSecretRequest,
} from "./models/webhook-endpoints-roll-secret-request.js";
export {
  webhookEndpointsRollSecretResponseSchema,
  type WebhookEndpointsRollSecretResponse,
} from "./models/webhook-endpoints-roll-secret-response.js";
export {
  webhookEndpointsTestRequestSchema,
  type WebhookEndpointsTestRequest,
} from "./models/webhook-endpoints-test-request.js";
export {
  webhookEndpointsTestResponseSchema,
  type WebhookEndpointsTestResponse,
} from "./models/webhook-endpoints-test-response.js";
export {
  webhookEventsResendRequestSchema,
  type WebhookEventsResendRequest,
} from "./models/webhook-events-resend-request.js";
export {
  webhookEventsResendResponseSchema,
  type WebhookEventsResendResponse,
} from "./models/webhook-events-resend-response.js";
export { webhookEventsResponseSchema, type WebhookEventsResponse } from "./models/webhook-events-response.js";
export {
  webhookEventsResponseGetWebhookEventSchema,
  type WebhookEventsResponseGetWebhookEvent,
} from "./models/webhook-events-response-get-webhook-event.js";
export { ButtonPreset, buttonPresetSchema } from "./models/button-preset.js";
export { Environment, environmentSchema } from "./models/environment.js";
export { EnvironmentCreateOffer, environmentCreateOfferSchema } from "./models/environment-create-offer.js";
export { EnvironmentListEvents, environmentListEventsSchema } from "./models/environment-list-events.js";
export { EnvironmentListOffers, environmentListOffersSchema } from "./models/environment-list-offers.js";
export {
  EnvironmentPublishEvent,
  environmentPublishEventSchema,
} from "./models/environment-publish-event.js";
export { EventStatus, eventStatusSchema } from "./models/event-status.js";
export { Interval, intervalSchema } from "./models/interval.js";
export { OfferStatus, offerStatusSchema } from "./models/offer-status.js";
export { PaymentMethod, paymentMethodSchema } from "./models/payment-method.js";
export {
  PaymentMethodAgilisAdvertisingRestApiOffers,
  paymentMethodAgilisAdvertisingRestApiOffersSchema,
} from "./models/payment-method-agilis-advertising-rest-api-offers.js";
export { TypeListWebhookEvents, typeListWebhookEventsSchema } from "./models/type-list-webhook-events.js";

export {
  parseAgilisDatingWebhookEvent,
  type AgilisDatingWebhookEvent,
} from "./webhooks/agilis-dating-webhook-event.js";
export {
  WebhookRequest,
  type RequestBodyStream,
  type RequestHeaders,
} from "./core/webhooks/webhook-request.js";

export {
  CoreError as AgilisDatingError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
