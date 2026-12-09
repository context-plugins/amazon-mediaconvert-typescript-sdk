import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information
 * about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).
 */
export const BitstreamModeEac3Settings = {
  CompleteMain: "COMPLETE_MAIN",
  Commentary: "COMMENTARY",
  Emergency: "EMERGENCY",
  HearingImpaired: "HEARING_IMPAIRED",
  VisuallyImpaired: "VISUALLY_IMPAIRED",
} as const;
export type BitstreamModeEac3Settings =
  | (typeof BitstreamModeEac3Settings)[keyof typeof BitstreamModeEac3Settings]
  | (string & {});

export const bitstreamModeEac3SettingsSchema: EnumSchema<BitstreamModeEac3Settings> =
  s.enumOf<BitstreamModeEac3Settings>(BitstreamModeEac3Settings);
