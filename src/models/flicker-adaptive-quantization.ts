import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only use this setting when you change the default value, AUTO, for the setting
 * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all
 * other adaptive quantization from your JSON job specification, MediaConvert automatically applies
 * the best types of quantization for your video content. When you set H264AdaptiveQuantization to a
 * value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled. Change
 * this value to Enabled to reduce I-frame pop. I-frame pop appears as a visual flicker that can
 * arise when the encoder saves bits by c
 */
export const FlickerAdaptiveQuantization = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type FlickerAdaptiveQuantization =
  | (typeof FlickerAdaptiveQuantization)[keyof typeof FlickerAdaptiveQuantization]
  | (string & {});

export const flickerAdaptiveQuantizationSchema: EnumSchema<FlickerAdaptiveQuantization> =
  s.enumOf<FlickerAdaptiveQuantization>(FlickerAdaptiveQuantization);
