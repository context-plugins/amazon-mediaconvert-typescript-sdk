import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioChannelTaggingSettingsSchema,
  type AudioChannelTaggingSettings,
} from "./audio-channel-tagging-settings.js";
import { audioCodecSettingsSchema, type AudioCodecSettings } from "./audio-codec-settings.js";
import {
  audioNormalizationSettingsSchema,
  type AudioNormalizationSettings,
} from "./audio-normalization-settings.js";
import {
  audioPitchCorrectionSettingsSchema,
  type AudioPitchCorrectionSettings,
} from "./audio-pitch-correction-settings.js";
import { audioTypeControlSchema, type AudioTypeControl } from "./audio-type-control.js";
import { languageCodeControlSchema, type LanguageCodeControl } from "./language-code-control.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";
import { remixSettingsSchema, type RemixSettings } from "./remix-settings.js";

export type AudioDescription = {
  audioChannelTaggingSettings?: AudioChannelTaggingSettings;
  audioNormalizationSettings?: AudioNormalizationSettings;
  audioPitchCorrectionSettings?: AudioPitchCorrectionSettings;
  /**
   * Specifies which audio data to use from each input. In the simplest case, specify an "Audio
   * Selector":#inputs-audio_selector by name based on its order within each input. For example if
   * you specify "Audio Selector 3", then the third audio selector will be used from each input. If
   * an input does not have an "Audio Selector 3", then the audio selector marked as "default" in
   * that input will be used. If there is no audio selector marked as "default", silence will be
   * inserted for the duration of that input. Alternatively, an "Audio Selector
   * Group":#inputs-audio_selector_group name may be specified, w
   */
  audioSourceName?: string;
  /**
   * Applies only if Follow Input Audio Type is unchecked (false). A number between 0 and 255. The
   * following are defined in ISO-IEC 13818-1: 0 = Undefined, 1 = Clean Effects, 2 = Hearing
   * Impaired, 3 = Visually Impaired Commentary, 4-255 = Reserved.
   */
  audioType?: number;
  /**
   * When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is
   * passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio
   * Type is included in the output. Otherwise the value in Audio Type is included in the output.
   * Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to
   * BROADCASTER_MIXED_AD.
   */
  audioTypeControl?: AudioTypeControl;
  codecSettings?: AudioCodecSettings;
  /**
   * Specify the language for this audio output track. The service puts this language code into your
   * output audio track when you set Language code control to Use configured. The service also uses
   * your specified custom language code when you set Language code control to Follow input, but
   * your input file doesn't specify a language code. For all outputs, you can use an ISO 639-2 or
   * ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646
   * specification. Streaming outputs are those that are in one of the following output groups:
   * CMAF, DASH ISO, Apple HLS, or Microsoft
   */
  customLanguageCode?: string;
  /**
   * Specify the language for your output audio track. To follow the input language: Leave blank.
   * When you do, also set Language code control to Follow input. If no input language is detected
   * MediaConvert will not write an output language code. To follow the input langauge, but fall
   * back to a specified language code if there is no input language to follow: Enter an ISO 639-2
   * three-letter language code in all capital letters. When you do, also set Language code control
   * to Follow input. To specify the language code: Enter an ISO 639 three-letter language code in
   * all capital letters. When you do, also
   */
  languageCode?: LanguageCode;
  /**
   * Specify which source for language code takes precedence for this audio track. When you choose
   * Follow input, the service uses the language code from the input track if it's present. If
   * there's no languge code on the input track, the service uses the code that you specify in the
   * setting Language code. When you choose Use configured, the service uses the language code that
   * you specify.
   */
  languageCodeControl?: LanguageCodeControl;
  remixSettings?: RemixSettings;
  /**
   * Specify a label for this output audio stream. For example, "English", "Director commentary", or
   * "track_2". For streaming outputs, MediaConvert passes this information into destination
   * manifests for display on the end-viewer's player device. For outputs in other output groups,
   * the service ignores this setting.
   */
  streamName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioDescriptionSchema: Schema<AudioDescription> = s.object<AudioDescription>(
  {
    audioChannelTaggingSettings: s.optional(s.lazy(() => audioChannelTaggingSettingsSchema)),
    audioNormalizationSettings: s.optional(s.lazy(() => audioNormalizationSettingsSchema)),
    audioPitchCorrectionSettings: s.optional(s.lazy(() => audioPitchCorrectionSettingsSchema)),
    audioSourceName: s.optional(s.string()),
    audioType: s.optional(s.int()),
    audioTypeControl: s.optional(s.lazy(() => audioTypeControlSchema)),
    codecSettings: s.optional(s.lazy(() => audioCodecSettingsSchema)),
    customLanguageCode: s.optional(s.string()),
    languageCode: s.optional(s.lazy(() => languageCodeSchema)),
    languageCodeControl: s.optional(s.lazy(() => languageCodeControlSchema)),
    remixSettings: s.optional(s.lazy(() => remixSettingsSchema)),
    streamName: s.optional(s.string()),
    _keysMap: {
      audioChannelTaggingSettings: "AudioChannelTaggingSettings",
      audioNormalizationSettings: "AudioNormalizationSettings",
      audioPitchCorrectionSettings: "AudioPitchCorrectionSettings",
      audioSourceName: "AudioSourceName",
      audioType: "AudioType",
      audioTypeControl: "AudioTypeControl",
      codecSettings: "CodecSettings",
      customLanguageCode: "CustomLanguageCode",
      languageCode: "LanguageCode",
      languageCodeControl: "LanguageCodeControl",
      remixSettings: "RemixSettings",
      streamName: "StreamName",
    },
  },
  { additionalProperties: s.json() },
);
