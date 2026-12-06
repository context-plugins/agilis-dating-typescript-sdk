import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTermsVersionIssuedRequestInternalSchema,
  dataTermsVersionIssuedRequestSchema,
  type DataTermsVersionIssuedRequest,
} from "./data-terms-version-issued-request.js";
import {
  requestWithSourceAsSourceSchema,
  type RequestWithSourceAsSource,
} from "./request-with-source-as-source.js";

export type TermsVersionIssuedRequest = {
  /**
   * Unique id of this webhook event (whevt_…). The same on every retry and resend: use it to ignore
   * duplicates.
   */
  id: string;
  /** @default "webhook_event" */
  object?: "webhook_event";
  /** @default "terms.version_issued" */
  type?: "terms.version_issued";
  /**
   * When the change happened, in Unix seconds. Events can arrive out of order: use this to order
   * them.
   */
  created: number;
  /** true for a LIVE endpoint, false for TEST. */
  livemode: boolean;
  /** Payload version. @default 1 */
  version?: 1;
  /** Present and true only on a message sent with Send test event. */
  test?: boolean;
  data: DataTermsVersionIssuedRequest;
  request: RequestWithSourceAsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const termsVersionIssuedRequestProperties: s.Shape<TermsVersionIssuedRequest> = {
  id: s.string(),
  object: s.defaulted(s.literal("webhook_event"), "webhook_event"),
  type: s.defaulted(s.literal("terms.version_issued"), "terms.version_issued"),
  created: s.int(),
  livemode: s.boolean(),
  version: s.defaulted(s.literal(1), 1),
  test: s.optional(s.boolean()),
  data: dataTermsVersionIssuedRequestInternalSchema,
  request: requestWithSourceAsSourceSchema,
};

export const termsVersionIssuedRequestInternalSchema: Schema<TermsVersionIssuedRequest> =
  s.object<TermsVersionIssuedRequest>(termsVersionIssuedRequestProperties, {
    additionalProperties: s.json(),
  });

export const termsVersionIssuedRequestSchema: Schema<TermsVersionIssuedRequest> = s.lazySchema(() =>
  s.object<TermsVersionIssuedRequest>(
    {
      ...termsVersionIssuedRequestProperties,
      data: dataTermsVersionIssuedRequestSchema,
    },
    { additionalProperties: s.json() },
  ),
);
