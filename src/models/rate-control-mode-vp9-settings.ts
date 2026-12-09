import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode. */
export const RateControlModeVp9Settings = {
  Vbr: "VBR",
} as const;
export type RateControlModeVp9Settings =
  | (typeof RateControlModeVp9Settings)[keyof typeof RateControlModeVp9Settings]
  | (string & {});

export const rateControlModeVp9SettingsSchema: EnumSchema<RateControlModeVp9Settings> =
  s.enumOf<RateControlModeVp9Settings>(RateControlModeVp9Settings);
