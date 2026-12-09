import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Dolby Digital Plus coding mode. Determines number of channels. */
export const CodingModeEac3Settings = {
  CodingMode10: "CODING_MODE_1_0",
  CodingMode20: "CODING_MODE_2_0",
  CodingMode32: "CODING_MODE_3_2",
  CodingModeAuto: "CODING_MODE_AUTO",
} as const;
export type CodingModeEac3Settings =
  | (typeof CodingModeEac3Settings)[keyof typeof CodingModeEac3Settings]
  | (string & {});

export const codingModeEac3SettingsSchema: EnumSchema<CodingModeEac3Settings> =
  s.enumOf<CodingModeEac3Settings>(CodingModeEac3Settings);
