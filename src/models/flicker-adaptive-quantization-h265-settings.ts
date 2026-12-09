import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual
 * flicker that can arise when the encoder saves bits by copying some macroblocks many times from
 * frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder
 * updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled
 * by default. Related setting: In addition to enabling this setting, you must also set
 * adaptiveQuantization to a value other than Off.
 */
export const FlickerAdaptiveQuantizationH265Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type FlickerAdaptiveQuantizationH265Settings =
  | (typeof FlickerAdaptiveQuantizationH265Settings)[keyof typeof FlickerAdaptiveQuantizationH265Settings]
  | (string & {});

export const flickerAdaptiveQuantizationH265SettingsSchema: EnumSchema<FlickerAdaptiveQuantizationH265Settings> =
  s.enumOf<FlickerAdaptiveQuantizationH265Settings>(FlickerAdaptiveQuantizationH265Settings);
