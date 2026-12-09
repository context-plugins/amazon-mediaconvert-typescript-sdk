import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the strength of any adaptive quantization filters that you enable. The value that you
 * choose here applies to Spatial adaptive quantization.
 */
export const AdaptiveQuantization = {
  Off: "OFF",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Higher: "HIGHER",
  Max: "MAX",
} as const;
export type AdaptiveQuantization =
  | (typeof AdaptiveQuantization)[keyof typeof AdaptiveQuantization]
  | (string & {});

export const adaptiveQuantizationSchema: EnumSchema<AdaptiveQuantization> =
  s.enumOf<AdaptiveQuantization>(AdaptiveQuantization);
