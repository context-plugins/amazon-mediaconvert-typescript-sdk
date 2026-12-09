import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only applies when you set Deinterlace mode to Deinterlace or Adaptive. Interpolate produces
 * sharper pictures, while blend produces smoother motion. If your source file includes a ticker,
 * such as a scrolling headline at the bottom of the frame: Choose Interpolate ticker or Blend
 * ticker. To apply field doubling: Choose Linear interpolation. Note that Linear interpolation may
 * introduce video artifacts into your output.
 */
export const AlgorithmDeinterlacer = {
  Interpolate: "INTERPOLATE",
  InterpolateTicker: "INTERPOLATE_TICKER",
  Blend: "BLEND",
  BlendTicker: "BLEND_TICKER",
  LinearInterpolation: "LINEAR_INTERPOLATION",
} as const;
export type AlgorithmDeinterlacer =
  | (typeof AlgorithmDeinterlacer)[keyof typeof AlgorithmDeinterlacer]
  | (string & {});

export const algorithmDeinterlacerSchema: EnumSchema<AlgorithmDeinterlacer> =
  s.enumOf<AlgorithmDeinterlacer>(AlgorithmDeinterlacer);
