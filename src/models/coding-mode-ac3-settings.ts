import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Dolby Digital coding mode. Determines number of channels. */
export const CodingModeAc3Settings = {
  CodingMode10: "CODING_MODE_1_0",
  CodingMode11: "CODING_MODE_1_1",
  CodingMode20: "CODING_MODE_2_0",
  CodingMode32Lfe: "CODING_MODE_3_2_LFE",
  CodingModeAuto: "CODING_MODE_AUTO",
} as const;
export type CodingModeAc3Settings =
  | (typeof CodingModeAc3Settings)[keyof typeof CodingModeAc3Settings]
  | (string & {});

export const codingModeAc3SettingsSchema: EnumSchema<CodingModeAc3Settings> =
  s.enumOf<CodingModeAc3Settings>(CodingModeAc3Settings);
