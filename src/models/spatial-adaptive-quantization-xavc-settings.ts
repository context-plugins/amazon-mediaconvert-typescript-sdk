import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The best way to set up adaptive quantization is to keep the default value, Auto, for the setting
 * Adaptive quantization. When you do so, MediaConvert automatically applies the best types of
 * quantization for your video content. Include this setting in your JSON job specification only
 * when you choose to change the default value for Adaptive quantization. For this setting, keep the
 * default value, Enabled, to adjust quantization within each frame based on spatial variation of
 * content complexity. When you enable this feature, the encoder uses fewer bits on areas that can
 * sustain more distortion with
 */
export const SpatialAdaptiveQuantizationXavcSettings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SpatialAdaptiveQuantizationXavcSettings =
  | (typeof SpatialAdaptiveQuantizationXavcSettings)[keyof typeof SpatialAdaptiveQuantizationXavcSettings]
  | (string & {});

export const spatialAdaptiveQuantizationXavcSettingsSchema: EnumSchema<SpatialAdaptiveQuantizationXavcSettings> =
  s.enumOf<SpatialAdaptiveQuantizationXavcSettings>(SpatialAdaptiveQuantizationXavcSettings);
