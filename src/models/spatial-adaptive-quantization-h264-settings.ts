import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only use this setting when you change the default value, Auto, for the setting
 * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all
 * other adaptive quantization from your JSON job specification, MediaConvert automatically applies
 * the best types of quantization for your video content. When you set H264AdaptiveQuantization to a
 * value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled. Keep
 * this default value to adjust quantization within each frame based on spatial variation of content
 * complexity. When you enable this feat
 */
export const SpatialAdaptiveQuantizationH264Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SpatialAdaptiveQuantizationH264Settings =
  | (typeof SpatialAdaptiveQuantizationH264Settings)[keyof typeof SpatialAdaptiveQuantizationH264Settings]
  | (string & {});

export const spatialAdaptiveQuantizationH264SettingsSchema: EnumSchema<SpatialAdaptiveQuantizationH264Settings> =
  s.enumOf<SpatialAdaptiveQuantizationH264Settings>(SpatialAdaptiveQuantizationH264Settings);
