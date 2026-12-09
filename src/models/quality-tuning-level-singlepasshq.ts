import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for output
 * video quality. The default behavior is faster, lower quality, single-pass encoding.
 */
export const QualityTuningLevelSinglepasshq = {
  SinglePass: "SINGLE_PASS",
  SinglePassHq: "SINGLE_PASS_HQ",
  MultiPassHq: "MULTI_PASS_HQ",
} as const;
export type QualityTuningLevelSinglepasshq =
  | (typeof QualityTuningLevelSinglepasshq)[keyof typeof QualityTuningLevelSinglepasshq]
  | (string & {});

export const qualityTuningLevelSinglepasshqSchema: EnumSchema<QualityTuningLevelSinglepasshq> =
  s.enumOf<QualityTuningLevelSinglepasshq>(QualityTuningLevelSinglepasshq);
