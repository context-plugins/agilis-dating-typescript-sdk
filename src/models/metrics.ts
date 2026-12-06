import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Metrics = {
  clicks?: number;
  attendees?: string;
  invitesSent?: string;
  invitesAccepted?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsSchema: Schema<Metrics> = s.object<Metrics>(
  {
    clicks: s.optional(s.int()),
    attendees: s.optional(s.string()),
    invitesSent: s.optional(s.string()),
    invitesAccepted: s.optional(s.string()),
    _keysMap: {
      invitesSent: "invites_sent",
      invitesAccepted: "invites_accepted",
    },
  },
  { additionalProperties: s.json() },
);
