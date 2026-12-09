import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the sample range metadata in your input video is accurate, or if you don't know about sample
 * range, keep the default value, Follow, for this setting. When you do, the service automatically
 * detects your input sample range. If your input video has metadata indicating the wrong sample
 * range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range
 * information in the input metadata. Regardless of whether MediaConvert uses the input sample range
 * or the sample range that you specify, MediaConvert uses the sample range for transcoding and also
 * writes it to the out
 */
export const SampleRange = {
  Follow: "FOLLOW",
  FullRange: "FULL_RANGE",
  LimitedRange: "LIMITED_RANGE",
} as const;
export type SampleRange = (typeof SampleRange)[keyof typeof SampleRange] | (string & {});

export const sampleRangeSchema: EnumSchema<SampleRange> = s.enumOf<SampleRange>(SampleRange);
