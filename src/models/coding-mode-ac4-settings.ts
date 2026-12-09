import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Dolby AC-4 coding mode. Determines number of channels. Maps to dlb_paec_ac4_bed_channel_config in
 * the encoder implementation. - CODING_MODE_2_0: 2.0 (stereo) - maps to
 * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_20 - CODING_MODE_3_2_LFE: 5.1 surround - maps to
 * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_51 - CODING_MODE_5_1_4: 5.1.4 immersive - maps to
 * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_514
 */
export const CodingModeAc4Settings = {
  CodingMode20: "CODING_MODE_2_0",
  CodingMode32Lfe: "CODING_MODE_3_2_LFE",
  CodingMode514: "CODING_MODE_5_1_4",
} as const;
export type CodingModeAc4Settings =
  | (typeof CodingModeAc4Settings)[keyof typeof CodingModeAc4Settings]
  | (string & {});

export const codingModeAc4SettingsSchema: EnumSchema<CodingModeAc4Settings> =
  s.enumOf<CodingModeAc4Settings>(CodingModeAc4Settings);
