import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationCorrectionSchema, type AudioDurationCorrection } from "./audio-duration-correction.js";
import { defaultSelectionSchema, type DefaultSelection } from "./default-selection.js";
import {
  hlsRenditionGroupSettingsSchema,
  type HlsRenditionGroupSettings,
} from "./hls-rendition-group-settings.js";
import {
  languageCodeVariantShtxjhSchema,
  type LanguageCodeVariantShtxjh,
} from "./language-code-variant-shtxjh.js";
import { remixSettingsSchema, type RemixSettings } from "./remix-settings.js";
import { selectorTypeSchema, type SelectorType } from "./selector-type.js";
import { smpte337PassthroughSchema, type Smpte337Passthrough } from "./smpte337-passthrough.js";

export type AudioSelector = {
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
  /**
   * Selects a specific language code from within an audio source, using the ISO 639-2 or ISO 639-3
   * three-letter language code
   */
  customLanguageCode?: string;
  /**
   * Specify a fallback audio selector for this input. Use to ensure outputs have audio even when
   * the audio selector you specify in your output is missing from the source. DEFAULT (Checked in
   * the MediaConvert console): If your output settings specify an audio selector that does not
   * exist in this input, MediaConvert uses this audio selector instead. This is useful when you
   * have multiple inputs with a different number of audio tracks. NOT_DEFAULT (Unchecked in the
   * MediaConvert console): MediaConvert will not fallback from any missing audio selector. Any
   * output specifying a missing audio selector will
   */
  defaultSelection?: DefaultSelection;
  /** Specify the S3, HTTP, or HTTPS URL for your external audio file input. */
  externalAudioFileInput?: string;
  hlsRenditionGroupSettings?: HlsRenditionGroupSettings;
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
  /** Selects a specific PID from within an audio source (e.g. 257 selects PID 0x101). */
  pids?: number[];
  /**
   * Use this setting for input streams that contain Dolby E, to have the service extract specific
   * program data from the track. To select multiple programs, create multiple selectors with the
   * same Track and different Program numbers. In the console, this setting is visible when you set
   * Selector type to Track. Choose the program number from the dropdown list. If your input file
   * has incorrect metadata, you can choose All channels instead of a program number to have the
   * service ignore the program IDs and include all the programs in the track.
   */
  programSelection?: number;
  remixSettings?: RemixSettings;
  /**
   * Specify how MediaConvert selects audio content within your input. The default is Track. PID:
   * Select audio by specifying the Packet Identifier (PID) values for MPEG Transport Stream inputs.
   * Use this when you know the exact PID values of your audio streams. Track: Default. Select audio
   * by track number. This is the most common option and works with most input container formats. If
   * more types of audio data get recognized in the future, these numberings may shift, but the
   * numberings used for Stream mode will not. Language code: Select audio by language using an ISO
   * 639-2 or ISO 639-3 three-letter c
   */
  selectorType?: SelectorType;
  /**
   * Specify whether to pass SMPTE 337M-wrapped audio (such as Dolby E) through without unwrapping.
   * Choose Enabled to pass the SMPTE 337M container through unchanged, treating the track as raw
   * PCM. Choose Disabled (default) to automatically detect and unwrap SMPTE 337M data, extracting
   * the underlying Dolby E programs as separate audio tracks for encoding. When this field is
   * absent, the service defaults to Disabled (auto-unwrap).
   */
  smpte337Passthrough?: Smpte337Passthrough;
  /**
   * Identify a track from the input audio to include in this selector by entering the stream index
   * number. These numberings count all tracks in the input file, but only a track containing audio
   * data may be used here. To include several tracks in a single audio selector, specify multiple
   * tracks as follows. Using the console, enter a comma-separated list. For example, type "1,2,3"
   * to include tracks 1 through 3.
   */
  streams?: number[];
  /**
   * Identify a track from the input audio to include in this selector by entering the track index
   * number. These numberings include only tracks recognized as audio. If the service recognizes
   * more types of audio tracks in the future, these numberings may shift. To include several tracks
   * in a single audio selector, specify multiple tracks as follows. Using the console, enter a
   * comma-separated list. For example, type "1,2,3" to include tracks 1 through 3.
   */
  tracks?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSelectorSchema: Schema<AudioSelector> = s.object<AudioSelector>(
  {
    audioDurationCorrection: s.optional(s.lazy(() => audioDurationCorrectionSchema)),
    customLanguageCode: s.optional(s.string()),
    defaultSelection: s.optional(s.lazy(() => defaultSelectionSchema)),
    externalAudioFileInput: s.optional(s.string()),
    hlsRenditionGroupSettings: s.optional(s.lazy(() => hlsRenditionGroupSettingsSchema)),
    languageCode: s.optional(s.lazy(() => languageCodeVariantShtxjhSchema)),
    offset: s.optional(s.int()),
    pids: s.optional(s.array(s.int())),
    programSelection: s.optional(s.int()),
    remixSettings: s.optional(s.lazy(() => remixSettingsSchema)),
    selectorType: s.optional(s.lazy(() => selectorTypeSchema)),
    smpte337Passthrough: s.optional(s.lazy(() => smpte337PassthroughSchema)),
    streams: s.optional(s.array(s.int())),
    tracks: s.optional(s.array(s.int())),
    _keysMap: {
      audioDurationCorrection: "AudioDurationCorrection",
      customLanguageCode: "CustomLanguageCode",
      defaultSelection: "DefaultSelection",
      externalAudioFileInput: "ExternalAudioFileInput",
      hlsRenditionGroupSettings: "HlsRenditionGroupSettings",
      languageCode: "LanguageCode",
      offset: "Offset",
      pids: "Pids",
      programSelection: "ProgramSelection",
      remixSettings: "RemixSettings",
      selectorType: "SelectorType",
      smpte337Passthrough: "Smpte337Passthrough",
      streams: "Streams",
      tracks: "Tracks",
    },
  },
  { additionalProperties: s.json() },
);
