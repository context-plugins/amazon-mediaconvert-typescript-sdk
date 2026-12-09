import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the bitstream mode for the AC-4 stream that the encoder emits. For more information about
 * the AC-4 bitstream mode, see ETSI TS 103 190. Maps to dlb_paec_ac4_bed_classifier in the encoder
 * implementation. - COMPLETE_MAIN: Complete Main (standard mix) - EMERGENCY: Stereo Emergency
 * content
 */
export const BitstreamModeAc4Settings = {
  CompleteMain: "COMPLETE_MAIN",
  Emergency: "EMERGENCY",
} as const;
export type BitstreamModeAc4Settings =
  | (typeof BitstreamModeAc4Settings)[keyof typeof BitstreamModeAc4Settings]
  | (string & {});

export const bitstreamModeAc4SettingsSchema: EnumSchema<BitstreamModeAc4Settings> =
  s.enumOf<BitstreamModeAc4Settings>(BitstreamModeAc4Settings);
