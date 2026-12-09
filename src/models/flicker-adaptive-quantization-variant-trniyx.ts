import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The best way to set up adaptive quantization is to keep the default value, Auto, for the setting
 * Adaptive quantization. When you do so, MediaConvert automatically applies the best types of
 * quantization for your video content. Include this setting in your JSON job specification only
 * when you choose to change the default value for Adaptive quantization. Enable this setting to
 * have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when
 * the encoder saves bits by copying some macroblocks many times from frame to frame, and then
 * refreshes them at the I-frame. Whe
 */
export const FlickerAdaptiveQuantizationVariantTrniyx = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type FlickerAdaptiveQuantizationVariantTrniyx =
  | (typeof FlickerAdaptiveQuantizationVariantTrniyx)[keyof typeof FlickerAdaptiveQuantizationVariantTrniyx]
  | (string & {});

export const flickerAdaptiveQuantizationVariantTrniyxSchema: EnumSchema<FlickerAdaptiveQuantizationVariantTrniyx> =
  s.enumOf<FlickerAdaptiveQuantizationVariantTrniyx>(FlickerAdaptiveQuantizationVariantTrniyx);
