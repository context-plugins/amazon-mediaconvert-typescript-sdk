import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify which SPEKE version 2.0 audio preset MediaConvert uses to request content keys from your
 * SPEKE server. For more information, see:
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/drm-content-speke-v2-presets.html To encrypt
 * to your audio outputs, choose from the following: Audio preset 1, Audio preset 2, or Audio preset
 * 3. To encrypt your audio outputs, using the same content key for both your audio and video
 * outputs: Choose Shared. When you do, you must also set SPEKE v2.0 video preset to Shared. To not
 * encrypt your audio outputs: Choose Unencrypted. When you do, to encrypt your vid
 */
export const SpekeAudioPreset = {
  PresetAudio1: "PRESET_AUDIO_1",
  PresetAudio2: "PRESET_AUDIO_2",
  PresetAudio3: "PRESET_AUDIO_3",
  Shared: "SHARED",
  Unencrypted: "UNENCRYPTED",
} as const;
export type SpekeAudioPreset = (typeof SpekeAudioPreset)[keyof typeof SpekeAudioPreset] | (string & {});

export const spekeAudioPresetSchema: EnumSchema<SpekeAudioPreset> =
  s.enumOf<SpekeAudioPreset>(SpekeAudioPreset);
