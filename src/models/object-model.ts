import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forSchema, type For } from "./for.js";

/** The invoice. Download it from the Ad Portal's Invoices page. */
export type ObjectModel = {
  invoiceNumber?: string;
  invoiceDate?: Date | null;
  for?: For;
  offerId?: number | null;
  eventId?: number | null;
  /** Excluding VAT. */
  amount?: number | null;
  currency?: string | null;
  adPortalUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const objectModelProperties: s.Shape<ObjectModel> = {
  invoiceNumber: s.optional(s.string()),
  invoiceDate: s.optionalNullable(s.dateTime()),
  for: s.optional(s.lazy(() => forSchema)),
  offerId: s.optionalNullable(s.int()),
  eventId: s.optionalNullable(s.int()),
  amount: s.optionalNullable(s.float64()),
  currency: s.optionalNullable(s.string()),
  adPortalUrl: s.optional(s.string()),
  _keysMap: {
    invoiceNumber: "invoice_number",
    invoiceDate: "invoice_date",
    offerId: "offer_id",
    eventId: "event_id",
    adPortalUrl: "ad_portal_url",
  },
};

export const objectModelInternalSchema: Schema<ObjectModel> = s.object<ObjectModel>(objectModelProperties, {
  additionalProperties: s.json(),
});

export const objectModelSchema: Schema<ObjectModel> = s.lazySchema(() =>
  s.object<ObjectModel>(
    {
      ...objectModelProperties,
      adPortalUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
