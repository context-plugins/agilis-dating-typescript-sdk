import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectModelInternalSchema, objectModelSchema, type ObjectModel } from "./object-model.js";

export type DataInvoiceCreatedRequest = {
  /** The invoice. Download it from the Ad Portal's Invoices page. */
  object: ObjectModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataInvoiceCreatedRequestProperties: s.Shape<DataInvoiceCreatedRequest> = {
  object: objectModelInternalSchema,
};

export const dataInvoiceCreatedRequestInternalSchema: Schema<DataInvoiceCreatedRequest> =
  s.object<DataInvoiceCreatedRequest>(dataInvoiceCreatedRequestProperties, {
    additionalProperties: s.json(),
  });

export const dataInvoiceCreatedRequestSchema: Schema<DataInvoiceCreatedRequest> = s.lazySchema(() =>
  s.object<DataInvoiceCreatedRequest>(
    {
      ...dataInvoiceCreatedRequestProperties,
      object: objectModelSchema,
    },
    { additionalProperties: s.json() },
  ),
);
