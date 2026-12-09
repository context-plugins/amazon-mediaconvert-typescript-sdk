import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for output
 * video quality. The default behavior is faster, lower quality, multi-pass encoding.
 */
export const QualityTuningLevelMultipasshq = {
  MultiPass: "MULTI_PASS",
  MultiPassHq: "MULTI_PASS_HQ",
} as const;
export type QualityTuningLevelMultipasshq =
  | (typeof QualityTuningLevelMultipasshq)[keyof typeof QualityTuningLevelMultipasshq]
  | (string & {});

export const qualityTuningLevelMultipasshqSchema: EnumSchema<QualityTuningLevelMultipasshq> =
  s.enumOf<QualityTuningLevelMultipasshq>(QualityTuningLevelMultipasshq);
