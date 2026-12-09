import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Use Rate control mode to specify whether the bitrate is variable (vbr) or constant (cbr). */
export const RateControlModeMpeg2Settings = {
  Vbr: "VBR",
  Cbr: "CBR",
} as const;
export type RateControlModeMpeg2Settings =
  | (typeof RateControlModeMpeg2Settings)[keyof typeof RateControlModeMpeg2Settings]
  | (string & {});

export const rateControlModeMpeg2SettingsSchema: EnumSchema<RateControlModeMpeg2Settings> =
  s.enumOf<RateControlModeMpeg2Settings>(RateControlModeMpeg2Settings);
