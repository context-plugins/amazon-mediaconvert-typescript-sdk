import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Quality tuning level you choose represents a trade-off between the encoding speed of your job
 * and the output video quality. For the fastest encoding speed at the cost of video quality: Choose
 * Single pass. For a good balance between encoding speed and video quality: Leave blank or keep the
 * default value Single pass HQ. For the best video quality, at the cost of encoding speed: Choose
 * Multi pass HQ. MediaConvert performs an analysis pass on your input followed by an encoding pass.
 * Outputs that use this feature incur pro-tier pricing.
 */
export const QualityTuningLevelH264Settings = {
  SinglePass: "SINGLE_PASS",
  SinglePassHq: "SINGLE_PASS_HQ",
  MultiPassHq: "MULTI_PASS_HQ",
} as const;
export type QualityTuningLevelH264Settings =
  | (typeof QualityTuningLevelH264Settings)[keyof typeof QualityTuningLevelH264Settings]
  | (string & {});

export const qualityTuningLevelH264SettingsSchema: EnumSchema<QualityTuningLevelH264Settings> =
  s.enumOf<QualityTuningLevelH264Settings>(QualityTuningLevelH264Settings);
