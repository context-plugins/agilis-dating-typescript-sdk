import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interestSchema, type Interest } from "./interest.js";

/**
 * An Offer: a time-limited deal shown to Agilis members near the business, in the mode of the API
 * key that reads it.
 */
export type Offer = {
  /** The offer's id. */
  offerId?: number;
  /** As created. */
  title?: string;
  /** As created. */
  category?: string;
  /** As created. */
  description?: string;
  /** As created. */
  termsAndConditions?: string;
  /** The business name members see; `null` when your trading name is shown. */
  advertisedName?: unknown;
  /**
   * The notification members who opted in get when the offer starts. `null` on offers created
   * before these fields existed: those offers are never sent as a notification.
   */
  pushNotificationTitle?: string;
  /**
   * The notification members who opted in get when the offer starts. `null` on offers created
   * before these fields existed: those offers are never sent as a notification.
   */
  pushNotificationMessage?: string;
  /**
   * The button's text: `claim_offer`, `visit_website`, `install_app`, `book_now`, `get_directions`
   * or `custom`. `claim_offer` on offers created before the button text could be chosen.
   */
  buttonPreset?: string;
  /** Your own button text when `button_preset` is `custom`; otherwise `null`. */
  buttonText?: unknown;
  /** As created. */
  url?: string;
  /** Signed URL of the image. It expires, so do not store it. */
  image?: string;
  /** Where the offer is shown. */
  latitude?: number;
  /** Where the offer is shown. */
  longitude?: number;
  /** Where the offer is shown. */
  radius?: number;
  /** For example `["Male","Female"]`; empty when the offer targets every gender. */
  gender?: string[];
  /** `{interest_id, interest_name}` objects; empty when no interest targeting was applied. */
  interests?: Interest[];
  /** ISO 8601, UTC. */
  startDatetime?: string;
  /** ISO 8601, UTC. */
  expiryDatetime?: string;
  /** ISO 8601, UTC. */
  creationDatetime?: string;
  /** Awaiting Payment, Active, Scheduled, Paused or Ended. */
  offerStatus?: string;
  /** `enabled` or `disabled`: whether an Admin has disabled the offer. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerSchema: Schema<Offer> = s.object<Offer>(
  {
    offerId: s.optional(s.int()),
    title: s.optional(s.string()),
    category: s.optional(s.string()),
    description: s.optional(s.string()),
    termsAndConditions: s.optional(s.string()),
    advertisedName: s.optional(s.unknown()),
    pushNotificationTitle: s.optional(s.string()),
    pushNotificationMessage: s.optional(s.string()),
    buttonPreset: s.optional(s.string()),
    buttonText: s.optional(s.unknown()),
    url: s.optional(s.string()),
    image: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    radius: s.optional(s.int()),
    gender: s.optional(s.array(s.string())),
    interests: s.optional(s.array(s.lazy(() => interestSchema))),
    startDatetime: s.optional(s.string()),
    expiryDatetime: s.optional(s.string()),
    creationDatetime: s.optional(s.string()),
    offerStatus: s.optional(s.string()),
    status: s.optional(s.string()),
    _keysMap: {
      offerId: "offer_id",
      termsAndConditions: "terms_and_conditions",
      advertisedName: "advertised_name",
      pushNotificationTitle: "push_notification_title",
      pushNotificationMessage: "push_notification_message",
      buttonPreset: "button_preset",
      buttonText: "button_text",
      startDatetime: "start_datetime",
      expiryDatetime: "expiry_datetime",
      creationDatetime: "creation_datetime",
      offerStatus: "offer_status",
    },
  },
  { additionalProperties: s.json() },
);
