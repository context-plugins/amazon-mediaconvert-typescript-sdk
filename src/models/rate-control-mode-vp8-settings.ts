import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode. */
export const RateControlModeVp8Settings = {
  Vbr: "VBR",
} as const;
export type RateControlModeVp8Settings =
  | (typeof RateControlModeVp8Settings)[keyof typeof RateControlModeVp8Settings]
  | (string & {});

export const rateControlModeVp8SettingsSchema: EnumSchema<RateControlModeVp8Settings> =
  s.enumOf<RateControlModeVp8Settings>(RateControlModeVp8Settings);
