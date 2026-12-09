import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for output
 * video quality. The default behavior is faster, lower quality, single-pass encoding.
 */
export const QualityTuningLevelMpeg2Settings = {
  SinglePass: "SINGLE_PASS",
  MultiPass: "MULTI_PASS",
} as const;
export type QualityTuningLevelMpeg2Settings =
  | (typeof QualityTuningLevelMpeg2Settings)[keyof typeof QualityTuningLevelMpeg2Settings]
  | (string & {});

export const qualityTuningLevelMpeg2SettingsSchema: EnumSchema<QualityTuningLevelMpeg2Settings> =
  s.enumOf<QualityTuningLevelMpeg2Settings>(QualityTuningLevelMpeg2Settings);
