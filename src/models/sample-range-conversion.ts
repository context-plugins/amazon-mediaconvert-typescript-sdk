import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert limits the color sample range for this output. To create a limited range
 * output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert
 * performs a linear offset to color samples equally across all pixels and frames. Color samples in
 * 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235.
 * Note: For limited range inputs, values for color samples are passed through to your output
 * unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are
 * out of range or out of
 */
export const SampleRangeConversion = {
  LimitedRangeSqueeze: "LIMITED_RANGE_SQUEEZE",
  None: "NONE",
  LimitedRangeClip: "LIMITED_RANGE_CLIP",
} as const;
export type SampleRangeConversion =
  | (typeof SampleRangeConversion)[keyof typeof SampleRangeConversion]
  | (string & {});

export const sampleRangeConversionSchema: EnumSchema<SampleRangeConversion> =
  s.enumOf<SampleRangeConversion>(SampleRangeConversion);
