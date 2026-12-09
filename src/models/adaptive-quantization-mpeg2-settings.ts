import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the strength of any adaptive quantization filters that you enable. The value that you
 * choose here applies to the following settings: Spatial adaptive quantization, and Temporal
 * adaptive quantization.
 */
export const AdaptiveQuantizationMpeg2Settings = {
  Off: "OFF",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type AdaptiveQuantizationMpeg2Settings =
  | (typeof AdaptiveQuantizationMpeg2Settings)[keyof typeof AdaptiveQuantizationMpeg2Settings]
  | (string & {});

export const adaptiveQuantizationMpeg2SettingsSchema: EnumSchema<AdaptiveQuantizationMpeg2Settings> =
  s.enumOf<AdaptiveQuantizationMpeg2Settings>(AdaptiveQuantizationMpeg2Settings);
