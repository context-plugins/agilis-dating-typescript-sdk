import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

/**
 * An Event listing shown in the Events tab of the Agilis apps, in the mode of the API key that
 * reads it.
 */
export type Event = {
  eventId?: number;
  title?: string;
  description?: string;
  /** An Offer category, or an Event category. */
  category?: Category;
  venueName?: string;
  address?: string;
  city?: string;
  countryCode?: string;
  latitude?: number;
  longitude?: number;
  startsAt?: string;
  endsAt?: string;
  url?: string;
  /** Can be null. */
  advertisedName?: unknown;
  priceMin?: number;
  priceMax?: number;
  currency?: string;
  image?: string;
  imageLarge?: string;
  imageThumb?: string;
  eventStatus?: string;
  attendees?: string;
  owner?: Record<string, unknown>;
  environment?: string;
  rescheduleCount?: number;
  /** Can be null. */
  clonedFromEventId?: unknown;
  creationDatetime?: string;
  /** Can be null. */
  lastEditedAt?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    eventId: s.optional(s.int()),
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySchema)),
    venueName: s.optional(s.string()),
    address: s.optional(s.string()),
    city: s.optional(s.string()),
    countryCode: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    startsAt: s.optional(s.string()),
    endsAt: s.optional(s.string()),
    url: s.optional(s.string()),
    advertisedName: s.optional(s.unknown()),
    priceMin: s.optional(s.int()),
    priceMax: s.optional(s.int()),
    currency: s.optional(s.string()),
    image: s.optional(s.string()),
    imageLarge: s.optional(s.string()),
    imageThumb: s.optional(s.string()),
    eventStatus: s.optional(s.string()),
    attendees: s.optional(s.string()),
    owner: s.optional(s.record(s.string(), s.unknown())),
    environment: s.optional(s.string()),
    rescheduleCount: s.optional(s.int()),
    clonedFromEventId: s.optional(s.unknown()),
    creationDatetime: s.optional(s.string()),
    lastEditedAt: s.optional(s.unknown()),
    _keysMap: {
      eventId: "event_id",
      venueName: "venue_name",
      countryCode: "country_code",
      startsAt: "starts_at",
      endsAt: "ends_at",
      advertisedName: "advertised_name",
      priceMin: "price_min",
      priceMax: "price_max",
      imageLarge: "image_large",
      imageThumb: "image_thumb",
      eventStatus: "event_status",
      rescheduleCount: "reschedule_count",
      clonedFromEventId: "cloned_from_event_id",
      creationDatetime: "creation_datetime",
      lastEditedAt: "last_edited_at",
    },
  },
  { additionalProperties: s.json() },
);
