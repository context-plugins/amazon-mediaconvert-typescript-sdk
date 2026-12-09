import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep the default value, Auto, for this setting to have MediaConvert automatically apply the best
 * types of quantization for your video content. When you want to apply your quantization settings
 * manually, you must set H264AdaptiveQuantization to a value other than Auto. Use this setting to
 * specify the strength of any adaptive quantization filters that you enable. If you don't want
 * MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off.
 * Related settings: The value that you choose here applies to the following settings:
 * H264FlickerAdaptiveQuantization, H26
 */
export const AdaptiveQuantizationH264Settings = {
  Off: "OFF",
  Auto: "AUTO",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Higher: "HIGHER",
  Max: "MAX",
} as const;
export type AdaptiveQuantizationH264Settings =
  | (typeof AdaptiveQuantizationH264Settings)[keyof typeof AdaptiveQuantizationH264Settings]
  | (string & {});

export const adaptiveQuantizationH264SettingsSchema: EnumSchema<AdaptiveQuantizationH264Settings> =
  s.enumOf<AdaptiveQuantizationH264Settings>(AdaptiveQuantizationH264Settings);
