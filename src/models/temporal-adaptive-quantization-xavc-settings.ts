import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The best way to set up adaptive quantization is to keep the default value, Auto, for the setting
 * Adaptive quantization. When you do so, MediaConvert automatically applies the best types of
 * quantization for your video content. Include this setting in your JSON job specification only
 * when you choose to change the default value for Adaptive quantization. For this setting, keep the
 * default value, Enabled, to adjust quantization within each frame based on temporal variation of
 * content complexity. When you enable this feature, the encoder uses fewer bits on areas of the
 * frame that aren't moving and
 */
export const TemporalAdaptiveQuantizationXavcSettings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TemporalAdaptiveQuantizationXavcSettings =
  | (typeof TemporalAdaptiveQuantizationXavcSettings)[keyof typeof TemporalAdaptiveQuantizationXavcSettings]
  | (string & {});

export const temporalAdaptiveQuantizationXavcSettingsSchema: EnumSchema<TemporalAdaptiveQuantizationXavcSettings> =
  s.enumOf<TemporalAdaptiveQuantizationXavcSettings>(TemporalAdaptiveQuantizationXavcSettings);
