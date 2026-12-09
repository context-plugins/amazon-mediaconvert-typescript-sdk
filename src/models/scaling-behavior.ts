import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the video Scaling behavior when your output has a different resolution than your input.
 * For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-scaling.html
 * Select Smart Cropping using Elemental Inference as your scaling behavior to have Elemental
 * Inference automatically crop your video. Smart Crop requires a vertical output aspect ratio (1:1
 * is the widest aspect ratio supported).
 */
export const ScalingBehavior = {
  Default: "DEFAULT",
  StretchToOutput: "STRETCH_TO_OUTPUT",
  Fit: "FIT",
  FitNoUpscale: "FIT_NO_UPSCALE",
  Fill: "FILL",
  SmartCrop: "SMART_CROP",
} as const;
export type ScalingBehavior = (typeof ScalingBehavior)[keyof typeof ScalingBehavior] | (string & {});

export const scalingBehaviorSchema: EnumSchema<ScalingBehavior> = s.enumOf<ScalingBehavior>(ScalingBehavior);
