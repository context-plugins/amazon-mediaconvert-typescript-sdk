import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify which SPEKE version 2.0 video preset MediaConvert uses to request content keys from your
 * SPEKE server. For more information, see:
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/drm-content-speke-v2-presets.html To encrypt
 * to your video outputs, choose from the following: Video preset 1, Video preset 2, Video preset 3,
 * Video preset 4, Video preset 5, Video preset 6, Video preset 7, or Video preset 8. To encrypt
 * your video outputs, using the same content key for both your video and audio outputs: Choose
 * Shared. When you do, you must also set SPEKE v2.0 audio preset to Shared. To not
 */
export const SpekeVideoPreset = {
  PresetVideo1: "PRESET_VIDEO_1",
  PresetVideo2: "PRESET_VIDEO_2",
  PresetVideo3: "PRESET_VIDEO_3",
  PresetVideo4: "PRESET_VIDEO_4",
  PresetVideo5: "PRESET_VIDEO_5",
  PresetVideo6: "PRESET_VIDEO_6",
  PresetVideo7: "PRESET_VIDEO_7",
  PresetVideo8: "PRESET_VIDEO_8",
  Shared: "SHARED",
  Unencrypted: "UNENCRYPTED",
} as const;
export type SpekeVideoPreset = (typeof SpekeVideoPreset)[keyof typeof SpekeVideoPreset] | (string & {});

export const spekeVideoPresetSchema: EnumSchema<SpekeVideoPreset> =
  s.enumOf<SpekeVideoPreset>(SpekeVideoPreset);
