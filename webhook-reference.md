# Webhooks

> Source: [parseAgilisDatingWebhookEvent](src/webhooks/agilis-dating-webhook-event.ts)

## Usage

```ts
const webhookRequest = await WebhookRequest.fromRequest(request);

const event = parseAgilisDatingWebhookEvent(webhookRequest);

if (event.isOfferCreatedRequest()) {
  // TODO: Handle 'event.payload' of type OfferCreatedRequest
} else if (event.isOfferPaymentSucceededRequest()) {
  // TODO: Handle 'event.payload' of type OfferPaymentSucceededRequest
} else if (event.isOfferPaymentFailedRequest()) {
  // TODO: Handle 'event.payload' of type OfferPaymentFailedRequest
} else if (event.isOfferStartedRequest()) {
  // TODO: Handle 'event.payload' of type OfferStartedRequest
} else if (event.isOfferPausedRequest()) {
  // TODO: Handle 'event.payload' of type OfferPausedRequest
} else if (event.isOfferResumedRequest()) {
  // TODO: Handle 'event.payload' of type OfferResumedRequest
} else if (event.isOfferEndedRequest()) {
  // TODO: Handle 'event.payload' of type OfferEndedRequest
} else if (event.isOfferDeletedRequest()) {
  // TODO: Handle 'event.payload' of type OfferDeletedRequest
} else if (event.isOfferDisabledRequest()) {
  // TODO: Handle 'event.payload' of type OfferDisabledRequest
} else if (event.isOfferEnabledRequest()) {
  // TODO: Handle 'event.payload' of type OfferEnabledRequest
} else if (event.isEventPublishedRequest()) {
  // TODO: Handle 'event.payload' of type EventPublishedRequest
} else if (event.isEventUpdatedRequest()) {
  // TODO: Handle 'event.payload' of type EventUpdatedRequest
} else if (event.isEventRescheduledRequest()) {
  // TODO: Handle 'event.payload' of type EventRescheduledRequest
} else if (event.isEventCancelledRequest()) {
  // TODO: Handle 'event.payload' of type EventCancelledRequest
} else if (event.isEventDeletedRequest()) {
  // TODO: Handle 'event.payload' of type EventDeletedRequest
} else if (event.isEventEndedRequest()) {
  // TODO: Handle 'event.payload' of type EventEndedRequest
} else if (event.isBalanceToppedUpRequest()) {
  // TODO: Handle 'event.payload' of type BalanceToppedUpRequest
} else if (event.isBalanceLowRequest()) {
  // TODO: Handle 'event.payload' of type BalanceLowRequest
} else if (event.isInvoiceCreatedRequest()) {
  // TODO: Handle 'event.payload' of type InvoiceCreatedRequest
} else if (event.isTermsVersionIssuedRequest()) {
  // TODO: Handle 'event.payload' of type TermsVersionIssuedRequest
} else {
  // TODO: Handle 'event' of type AgilisDatingWebhookEvent, whose payload matches no listed event
}
```

<details>
<summary>offerCreatedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Offer was created: paid from your balance at once, or awaiting a card payment.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.created` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferCreatedRequest](src/models/offer-created-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerPaymentSucceededWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

The card payment for an Offer created with payment_method E completed.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.payment_succeeded` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferPaymentSucceededRequest](src/models/offer-payment-succeeded-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerPaymentFailedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

The card payment for an Offer was declined or failed, or its payment link expired. The Offer stays Awaiting Payment.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.payment_failed` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferPaymentFailedRequest](src/models/offer-payment-failed-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerStartedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Offer became visible to members: at once, or at its scheduled start.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.started` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferStartedRequest](src/models/offer-started-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerPausedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Offer was paused, by your organisation or by Agilis.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.paused` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferPausedRequest](src/models/offer-paused-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerResumedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paused Offer was resumed.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.resumed` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferResumedRequest](src/models/offer-resumed-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerEndedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Offer's time is up. Any unused time is credited to your balance.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.ended` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferEndedRequest](src/models/offer-ended-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerDeletedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Offer was deleted. Any unused time is credited to your balance.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.deleted` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferDeletedRequest](src/models/offer-deleted-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerDisabledWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Agilis took an Offer off members' feeds. Your Org Admins are told why by email.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.disabled` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferDisabledRequest](src/models/offer-disabled-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>offerEnabledWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Agilis put a disabled Offer back on members' feeds.

Sent as an HTTPS POST to each of your endpoints that listens for `offer.enabled` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[OfferEnabledRequest](src/models/offer-enabled-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventPublishedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event was published.

Sent as an HTTPS POST to each of your endpoints that listens for `event.published` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventPublishedRequest](src/models/event-published-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventUpdatedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event's details, image or crop changed.

Sent as an HTTPS POST to each of your endpoints that listens for `event.updated` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventUpdatedRequest](src/models/event-updated-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventRescheduledWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event moved to new dates.

Sent as an HTTPS POST to each of your endpoints that listens for `event.rescheduled` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventRescheduledRequest](src/models/event-rescheduled-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventCancelledWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event was cancelled.

Sent as an HTTPS POST to each of your endpoints that listens for `event.cancelled` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventCancelledRequest](src/models/event-cancelled-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventDeletedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event was deleted.

Sent as an HTTPS POST to each of your endpoints that listens for `event.deleted` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventDeletedRequest](src/models/event-deleted-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>eventEndedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An Event's end time passed.

Sent as an HTTPS POST to each of your endpoints that listens for `event.ended` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[EventEndedRequest](src/models/event-ended-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>balanceToppedUpWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

A top-up was credited to your balance.

Sent as an HTTPS POST to each of your endpoints that listens for `balance.topped_up` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[BalanceToppedUpRequest](src/models/balance-topped-up-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>balanceLowWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your Organisation balance (everyone's balances added together) fell below the low balance alert amount an Org Admin set in Settings. Sent once until the balance is back at or above that amount.

Sent as an HTTPS POST to each of your endpoints that listens for `balance.low` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[BalanceLowRequest](src/models/balance-low-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>invoiceCreatedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

An invoice was issued: for an Offer, an Event or a top-up.

Sent as an HTTPS POST to each of your endpoints that listens for `invoice.created` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[InvoiceCreatedRequest](src/models/invoice-created-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>termsVersionIssuedWebhook</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Agilis issued a new version of the Advertising Terms. An Org Admin must accept it before your organisation can create Offers or publish Events again, through the API too.

Sent as an HTTPS POST to each of your endpoints that listens for `terms.version_issued` (or `*`). Verify the `Agilis-Signature` header before trusting the body, and answer with any 2xx within 10 seconds. Ignore an `id` you have already handled: retries and resends repeat it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[TermsVersionIssuedRequest](src/models/terms-version-issued-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

