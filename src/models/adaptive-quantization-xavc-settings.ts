import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep the default value, Auto, for this setting to have MediaConvert automatically apply the best
 * types of quantization for your video content. When you want to apply your quantization settings
 * manually, you must set Adaptive quantization to a value other than Auto. Use this setting to
 * specify the strength of any adaptive quantization filters that you enable. If you don't want
 * MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off.
 * Related settings: The value that you choose here applies to the following settings: Flicker
 * adaptive quantization (flickerA
 */
export const AdaptiveQuantizationXavcSettings = {
  Off: "OFF",
  Auto: "AUTO",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Higher: "HIGHER",
  Max: "MAX",
} as const;
export type AdaptiveQuantizationXavcSettings =
  | (typeof AdaptiveQuantizationXavcSettings)[keyof typeof AdaptiveQuantizationXavcSettings]
  | (string & {});

export const adaptiveQuantizationXavcSettingsSchema: EnumSchema<AdaptiveQuantizationXavcSettings> =
  s.enumOf<AdaptiveQuantizationXavcSettings>(AdaptiveQuantizationXavcSettings);
