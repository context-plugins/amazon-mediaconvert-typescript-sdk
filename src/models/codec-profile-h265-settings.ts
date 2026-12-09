import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as
 * [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are
 * only available with the HEVC 4:2:2 License.
 */
export const CodecProfileH265Settings = {
  MainMain: "MAIN_MAIN",
  MainHigh: "MAIN_HIGH",
  Main10Main: "MAIN10_MAIN",
  Main10High: "MAIN10_HIGH",
  Main4228BitMain: "MAIN_422_8BIT_MAIN",
  Main4228BitHigh: "MAIN_422_8BIT_HIGH",
  Main42210BitMain: "MAIN_422_10BIT_MAIN",
  Main42210BitHigh: "MAIN_422_10BIT_HIGH",
} as const;
export type CodecProfileH265Settings =
  | (typeof CodecProfileH265Settings)[keyof typeof CodecProfileH265Settings]
  | (string & {});

export const codecProfileH265SettingsSchema: EnumSchema<CodecProfileH265Settings> =
  s.enumOf<CodecProfileH265Settings>(CodecProfileH265Settings);
