import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  captionDestinationSettingsSchema,
  type CaptionDestinationSettings,
} from "./caption-destination-settings.js";
import {
  languageCodeCaptionDescriptionSchema,
  type LanguageCodeCaptionDescription,
} from "./language-code-caption-description.js";
import { sourceSchema, type Source } from "./source.js";

export type CaptionDescription = {
  /**
   * Specifies the audio selector or audio selector group that MediaConvert uses to generate Smart
   * subtitles. The audio selector you choose must exist in all inputs for the job. If MediaConvert
   * can't detect speech in the audio, it can't generate subtitles. Required when source is
   * SMART_SUBTITLE; not allowed otherwise.
   */
  audioSourceNames?: string[];
  /**
   * Specifies which "Caption Selector":#inputs-caption_selector to use from each input when
   * generating captions. The name should be of the format "Caption Selector ", which denotes that
   * the Nth Caption Selector will be used from each input.
   */
  captionSelectorName?: string;
  /**
   * Specify the language for this captions output track. For most captions output formats, the
   * encoder puts this language information in the output captions metadata. If your output captions
   * format is DVB-Sub or Burn in, the encoder uses this language information when automatically
   * selecting the font script for rendering the captions text. For all outputs, you can use an ISO
   * 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full
   * RFC-5646 specification. Streaming outputs are those that are in one of the following output
   * groups: CMAF, DASH ISO, Apple HLS, or Micr
   */
  customLanguageCode?: string;
  destinationSettings?: CaptionDestinationSettings;
  /**
   * Specify the language of this captions output track. For most captions output formats, the
   * encoder puts this language information in the output captions metadata. If your output captions
   * format is DVB-Sub or Burn in, the encoder uses this language information to choose the font
   * language for rendering the captions text.
   */
  languageCode?: LanguageCodeCaptionDescription;
  /**
   * Specify a label for this set of output captions. For example, "English", "Director commentary",
   * or "track_2". For streaming outputs, MediaConvert passes this information into destination
   * manifests for display on the end-viewer's player device. For outputs in other output groups,
   * the service ignores this setting.
   */
  languageDescription?: string;
  /**
   * Specify the source of the captions for this caption description. Choose Captions input source
   * (INPUT_CAPTION_SELECTOR) to use a caption selector from your input. Choose Smart subtitling
   * (SMART_SUBTITLE) to have MediaConvert and Elemental Inference generate subtitles automatically
   * from an audio source that you specify.
   */
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionDescriptionSchema: Schema<CaptionDescription> = s.object<CaptionDescription>(
  {
    audioSourceNames: s.optional(s.array(s.string())),
    captionSelectorName: s.optional(s.string()),
    customLanguageCode: s.optional(s.string()),
    destinationSettings: s.optional(s.lazy(() => captionDestinationSettingsSchema)),
    languageCode: s.optional(s.lazy(() => languageCodeCaptionDescriptionSchema)),
    languageDescription: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    _keysMap: {
      audioSourceNames: "AudioSourceNames",
      captionSelectorName: "CaptionSelectorName",
      customLanguageCode: "CustomLanguageCode",
      destinationSettings: "DestinationSettings",
      languageCode: "LanguageCode",
      languageDescription: "LanguageDescription",
      source: "Source",
    },
  },
  { additionalProperties: s.json() },
);
