import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information
 * about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).
 */
export const BitstreamModeEac3AtmosSettings = {
  CompleteMain: "COMPLETE_MAIN",
} as const;
export type BitstreamModeEac3AtmosSettings =
  | (typeof BitstreamModeEac3AtmosSettings)[keyof typeof BitstreamModeEac3AtmosSettings]
  | (string & {});

export const bitstreamModeEac3AtmosSettingsSchema: EnumSchema<BitstreamModeEac3AtmosSettings> =
  s.enumOf<BitstreamModeEac3AtmosSettings>(BitstreamModeEac3AtmosSettings);
