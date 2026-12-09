import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Required. Specify whether your source content already contains Nielsen non-linear watermarks.
 * When you set this value to Watermarked, the service fails the job. Nielsen requires that you add
 * non-linear watermarking to only clean content that doesn't already have non-linear Nielsen
 * watermarks.
 */
export const SourceWatermarkStatus = {
  Clean: "CLEAN",
  Watermarked: "WATERMARKED",
} as const;
export type SourceWatermarkStatus =
  | (typeof SourceWatermarkStatus)[keyof typeof SourceWatermarkStatus]
  | (string & {});

export const sourceWatermarkStatusSchema: EnumSchema<SourceWatermarkStatus> =
  s.enumOf<SourceWatermarkStatus>(SourceWatermarkStatus);
