import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Post temporal sharpening strength to define the amount of sharpening the transcoder applies
 * to your output. Set Post temporal sharpening strength to Low, Medium, or High to indicate the
 * amount of sharpening.
 */
export const PostTemporalSharpeningStrength = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type PostTemporalSharpeningStrength =
  | (typeof PostTemporalSharpeningStrength)[keyof typeof PostTemporalSharpeningStrength]
  | (string & {});

export const postTemporalSharpeningStrengthSchema: EnumSchema<PostTemporalSharpeningStrength> =
  s.enumOf<PostTemporalSharpeningStrength>(PostTemporalSharpeningStrength);
