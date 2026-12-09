import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set Adaptive Quantization to Auto, or leave blank, MediaConvert automatically applies
 * quantization to improve the video quality of your output. Set Adaptive Quantization to Low,
 * Medium, High, Higher, or Max to manually control the strength of the quantization filter. When
 * you do, you can specify a value for Spatial Adaptive Quantization, Temporal Adaptive
 * Quantization, and Flicker Adaptive Quantization, to further control the quantization filter. Set
 * Adaptive Quantization to Off to apply no quantization to your output.
 */
export const AdaptiveQuantizationH265Settings = {
  Off: "OFF",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Higher: "HIGHER",
  Max: "MAX",
  Auto: "AUTO",
} as const;
export type AdaptiveQuantizationH265Settings =
  | (typeof AdaptiveQuantizationH265Settings)[keyof typeof AdaptiveQuantizationH265Settings]
  | (string & {});

export const adaptiveQuantizationH265SettingsSchema: EnumSchema<AdaptiveQuantizationH265Settings> =
  s.enumOf<AdaptiveQuantizationH265Settings>(AdaptiveQuantizationH265Settings);
