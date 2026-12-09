import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * 'With AV1 outputs, for rate control mode, MediaConvert supports quality-defined variable bitrate
 * (QVBR) and constant bitrate (CBR). You can''t use VBR.'
 */
export const RateControlModeAv1Settings = {
  Cbr: "CBR",
  Qvbr: "QVBR",
} as const;
export type RateControlModeAv1Settings =
  | (typeof RateControlModeAv1Settings)[keyof typeof RateControlModeAv1Settings]
  | (string & {});

export const rateControlModeAv1SettingsSchema: EnumSchema<RateControlModeAv1Settings> =
  s.enumOf<RateControlModeAv1Settings>(RateControlModeAv1Settings);
