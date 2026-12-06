import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The words on the offer's button in the Agilis apps and web app: `claim_offer` (Claim Offer, the
 * default when omitted or empty), `visit_website` (Visit our website), `install_app` (Install our
 * app), `book_now` (Book now), `get_directions` (Get directions) or `custom` (your own words, in
 * `button_text`). Ready-made texts are shown in each member's app language. Whatever the text, the
 * button opens your `url`. Any other value: `E14`. Example: `"book_now"`
 */
export const ButtonPreset = {
  ClaimOffer: "claim_offer",
  VisitWebsite: "visit_website",
  InstallApp: "install_app",
  BookNow: "book_now",
  GetDirections: "get_directions",
  Custom: "custom",
} as const;
export type ButtonPreset = (typeof ButtonPreset)[keyof typeof ButtonPreset] | (string & {});

export const buttonPresetSchema: EnumSchema<ButtonPreset> = s.enumOf<ButtonPreset>(ButtonPreset);
