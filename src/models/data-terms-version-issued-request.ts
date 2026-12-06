import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTermsVersionIssuedRequest = {
  object: string | null;
  /** The version label. */
  version?: string;
  /** When it was issued (UTC). */
  issuedAt?: Date;
  /** Where to read them. */
  url?: string;
  /** Where an Org Admin accepts them. */
  acceptUrl?: string;
  /** Always true: creating Offers and Events waits for acceptance. */
  acceptanceNeededToCreate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataTermsVersionIssuedRequestProperties: s.Shape<DataTermsVersionIssuedRequest> = {
  object: s.nullable(s.string()),
  version: s.optional(s.string()),
  issuedAt: s.optional(s.dateTime()),
  url: s.optional(s.string()),
  acceptUrl: s.optional(s.string()),
  acceptanceNeededToCreate: s.optional(s.boolean()),
  _keysMap: {
    issuedAt: "issued_at",
    acceptUrl: "accept_url",
    acceptanceNeededToCreate: "acceptance_needed_to_create",
  },
};

export const dataTermsVersionIssuedRequestInternalSchema: Schema<DataTermsVersionIssuedRequest> =
  s.object<DataTermsVersionIssuedRequest>(dataTermsVersionIssuedRequestProperties, {
    additionalProperties: s.json(),
  });

export const dataTermsVersionIssuedRequestSchema: Schema<DataTermsVersionIssuedRequest> = s.lazySchema(() =>
  s.object<DataTermsVersionIssuedRequest>(
    {
      ...dataTermsVersionIssuedRequestProperties,
      url: s.optional(s.string().check(s.url())),
      acceptUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
