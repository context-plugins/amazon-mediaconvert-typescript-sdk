import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The coding mode for Dolby Digital Plus JOC (Atmos). */
export const CodingModeEac3AtmosSettings = {
  CodingModeAuto: "CODING_MODE_AUTO",
  CodingMode514: "CODING_MODE_5_1_4",
  CodingMode714: "CODING_MODE_7_1_4",
  CodingMode916: "CODING_MODE_9_1_6",
} as const;
export type CodingModeEac3AtmosSettings =
  | (typeof CodingModeEac3AtmosSettings)[keyof typeof CodingModeEac3AtmosSettings]
  | (string & {});

export const codingModeEac3AtmosSettingsSchema: EnumSchema<CodingModeEac3AtmosSettings> =
  s.enumOf<CodingModeEac3AtmosSettings>(CodingModeEac3AtmosSettings);
