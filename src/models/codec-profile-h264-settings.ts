import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License. */
export const CodecProfileH264Settings = {
  Baseline: "BASELINE",
  High: "HIGH",
  High10Bit: "HIGH_10BIT",
  High422: "HIGH_422",
  High42210Bit: "HIGH_422_10BIT",
  Main: "MAIN",
} as const;
export type CodecProfileH264Settings =
  | (typeof CodecProfileH264Settings)[keyof typeof CodecProfileH264Settings]
  | (string & {});

export const codecProfileH264SettingsSchema: EnumSchema<CodecProfileH264Settings> =
  s.enumOf<CodecProfileH264Settings>(CodecProfileH264Settings);
