import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a
 * variable bitrate (VBR).
 */
export const RateControlModeMp3Settings = {
  Cbr: "CBR",
  Vbr: "VBR",
} as const;
export type RateControlModeMp3Settings =
  | (typeof RateControlModeMp3Settings)[keyof typeof RateControlModeMp3Settings]
  | (string & {});

export const rateControlModeMp3SettingsSchema: EnumSchema<RateControlModeMp3Settings> =
  s.enumOf<RateControlModeMp3Settings>(RateControlModeMp3Settings);
