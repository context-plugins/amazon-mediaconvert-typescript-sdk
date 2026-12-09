import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Coding mode that you specify determines the number of audio channels and the audio channel
 * layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and
 * Profile that you select. The following list shows the number of audio channels and channel layout
 * for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio
 * description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0
 * Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Six channels, C, L, R,
 * Ls, Rs, LFE. To follow the numb
 */
export const CodingMode = {
  AdReceiverMix: "AD_RECEIVER_MIX",
  CodingMode10: "CODING_MODE_1_0",
  CodingMode11: "CODING_MODE_1_1",
  CodingMode20: "CODING_MODE_2_0",
  CodingMode51: "CODING_MODE_5_1",
  CodingModeAuto: "CODING_MODE_AUTO",
} as const;
export type CodingMode = (typeof CodingMode)[keyof typeof CodingMode] | (string & {});

export const codingModeSchema: EnumSchema<CodingMode> = s.enumOf<CodingMode>(CodingMode);
