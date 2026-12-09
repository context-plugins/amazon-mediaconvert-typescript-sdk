import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spekeAudioPresetSchema, type SpekeAudioPreset } from "./speke-audio-preset.js";
import { spekeVideoPresetSchema, type SpekeVideoPreset } from "./speke-video-preset.js";

export type EncryptionContractConfiguration = {
  /**
   * Specify which SPEKE version 2.0 audio preset MediaConvert uses to request content keys from
   * your SPEKE server. For more information, see:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/drm-content-speke-v2-presets.html To encrypt
   * to your audio outputs, choose from the following: Audio preset 1, Audio preset 2, or Audio
   * preset 3. To encrypt your audio outputs, using the same content key for both your audio and
   * video outputs: Choose Shared. When you do, you must also set SPEKE v2.0 video preset to Shared.
   * To not encrypt your audio outputs: Choose Unencrypted. When you do, to encrypt your vid
   */
  spekeAudioPreset?: SpekeAudioPreset;
  /**
   * Specify which SPEKE version 2.0 video preset MediaConvert uses to request content keys from
   * your SPEKE server. For more information, see:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/drm-content-speke-v2-presets.html To encrypt
   * to your video outputs, choose from the following: Video preset 1, Video preset 2, Video preset
   * 3, Video preset 4, Video preset 5, Video preset 6, Video preset 7, or Video preset 8. To
   * encrypt your video outputs, using the same content key for both your video and audio outputs:
   * Choose Shared. When you do, you must also set SPEKE v2.0 audio preset to Shared. To not
   */
  spekeVideoPreset?: SpekeVideoPreset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionContractConfigurationSchema: Schema<EncryptionContractConfiguration> =
  s.object<EncryptionContractConfiguration>(
    {
      spekeAudioPreset: s.optional(s.lazy(() => spekeAudioPresetSchema)),
      spekeVideoPreset: s.optional(s.lazy(() => spekeVideoPresetSchema)),
      _keysMap: {
        spekeAudioPreset: "SpekeAudioPreset",
        spekeVideoPreset: "SpekeVideoPreset",
      },
    },
    { additionalProperties: s.json() },
  );
