import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the method that you want MediaConvert to use when increasing or decreasing your video's
 * frame rate. For numerically simple conversions, such as 60 fps to 30 fps: We recommend that you
 * keep the default value, Drop duplicate. For numerically complex conversions, to avoid stutter:
 * Choose Interpolate. This results in a smooth picture, but might introduce undesirable video
 * artifacts. For complex frame rate conversions, especially if your source video has already been
 * converted from its original cadence: Choose FrameFormer to do motion-compensated interpolation.
 * FrameFormer uses the best conv
 */
export const FramerateConversionAlgorithm = {
  DuplicateDrop: "DUPLICATE_DROP",
  Interpolate: "INTERPOLATE",
  Frameformer: "FRAMEFORMER",
  MaintainFrameCount: "MAINTAIN_FRAME_COUNT",
} as const;
export type FramerateConversionAlgorithm =
  | (typeof FramerateConversionAlgorithm)[keyof typeof FramerateConversionAlgorithm]
  | (string & {});

export const framerateConversionAlgorithmSchema: EnumSchema<FramerateConversionAlgorithm> =
  s.enumOf<FramerateConversionAlgorithm>(FramerateConversionAlgorithm);
