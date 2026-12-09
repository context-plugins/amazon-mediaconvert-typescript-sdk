import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationCorrectionSchema, type AudioDurationCorrection } from "./audio-duration-correction.js";
import {
  languageCodeVariantShtxjhSchema,
  type LanguageCodeVariantShtxjh,
} from "./language-code-variant-shtxjh.js";
import {
  selectorTypeDynamicAudioSelectorSchema,
  type SelectorTypeDynamicAudioSelector,
} from "./selector-type-dynamic-audio-selector.js";

export type DynamicAudioSelector = {
  /**
   * Apply audio timing corrections to help synchronize audio and video in your output. To apply
   * timing corrections, your input must meet the following requirements: * Container: MP4, or MOV,
   * with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following
   * audio timing correction settings: * Disabled (Default): Apply no correction. * Auto:
   * Recommended for most inputs. MediaConvert analyzes the audio timing in your input and
   * determines which correction setting to use, if needed. * Track: Adjust the duration of each
   * audio frame by a constant amount to align the audio track
   */
  audioDurationCorrection?: AudioDurationCorrection;
  /** Specify the S3, HTTP, or HTTPS URL for your external audio file input. */
  externalAudioFileInput?: string;
  /**
   * Specify the language, using an ISO 639-2 three-letter code in all capital letters. You can find
   * a list of codes at: https://www.loc.gov/standards/iso639-2/php/code_list.php
   */
  languageCode?: LanguageCodeVariantShtxjh;
  /**
   * Specify a time delta, in milliseconds, to offset the audio from the input video. To specify no
   * offset: Keep the default value, 0. To specify an offset: Enter an integer from -2147483648 to
   * 2147483647
   */
  offset?: number;
  /**
   * Specify which audio tracks to dynamically select from your source. To select all audio tracks:
   * Keep the default value, All tracks. To select all audio tracks with a specific language code:
   * Choose Language code. When you do, you must also specify a language code under the Language
   * code setting. If there is no matching Language code in your source, then no track will be
   * selected.
   */
  selectorType?: SelectorTypeDynamicAudioSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicAudioSelectorSchema: Schema<DynamicAudioSelector> = s.object<DynamicAudioSelector>(
  {
    audioDurationCorrection: s.optional(s.lazy(() => audioDurationCorrectionSchema)),
    externalAudioFileInput: s.optional(s.string()),
    languageCode: s.optional(s.lazy(() => languageCodeVariantShtxjhSchema)),
    offset: s.optional(s.int()),
    selectorType: s.optional(s.lazy(() => selectorTypeDynamicAudioSelectorSchema)),
    _keysMap: {
      audioDurationCorrection: "AudioDurationCorrection",
      externalAudioFileInput: "ExternalAudioFileInput",
      languageCode: "LanguageCode",
      offset: "Offset",
      selectorType: "SelectorType",
    },
  },
  { additionalProperties: s.json() },
);
