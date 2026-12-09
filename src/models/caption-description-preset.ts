import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  captionDestinationSettingsSchema,
  type CaptionDestinationSettings,
} from "./caption-destination-settings.js";
import {
  languageCodeCaptionDescriptionPresetSchema,
  type LanguageCodeCaptionDescriptionPreset,
} from "./language-code-caption-description-preset.js";

export type CaptionDescriptionPreset = {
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
  languageCode?: LanguageCodeCaptionDescriptionPreset;
  /**
   * Specify a label for this set of output captions. For example, "English", "Director commentary",
   * or "track_2". For streaming outputs, MediaConvert passes this information into destination
   * manifests for display on the end-viewer's player device. For outputs in other output groups,
   * the service ignores this setting.
   */
  languageDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionDescriptionPresetSchema: Schema<CaptionDescriptionPreset> =
  s.object<CaptionDescriptionPreset>(
    {
      customLanguageCode: s.optional(s.string()),
      destinationSettings: s.optional(s.lazy(() => captionDestinationSettingsSchema)),
      languageCode: s.optional(s.lazy(() => languageCodeCaptionDescriptionPresetSchema)),
      languageDescription: s.optional(s.string()),
      _keysMap: {
        customLanguageCode: "CustomLanguageCode",
        destinationSettings: "DestinationSettings",
        languageCode: "LanguageCode",
        languageDescription: "LanguageDescription",
      },
    },
    { additionalProperties: s.json() },
  );
