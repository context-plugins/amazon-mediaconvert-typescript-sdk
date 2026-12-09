import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only use this setting when you change the default value, AUTO, for the setting
 * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all
 * other adaptive quantization from your JSON job specification, MediaConvert automatically applies
 * the best types of quantization for your video content. When you set H264AdaptiveQuantization to a
 * value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled. Keep
 * this default value to adjust quantization within each frame based on temporal variation of
 * content complexity. When you enable this fe
 */
export const TemporalAdaptiveQuantization = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TemporalAdaptiveQuantization =
  | (typeof TemporalAdaptiveQuantization)[keyof typeof TemporalAdaptiveQuantization]
  | (string & {});

export const temporalAdaptiveQuantizationSchema: EnumSchema<TemporalAdaptiveQuantization> =
  s.enumOf<TemporalAdaptiveQuantization>(TemporalAdaptiveQuantization);
