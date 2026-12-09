import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionSourceSettingsSchema, type CaptionSourceSettings } from "./caption-source-settings.js";
import {
  languageCodeCaptionSelectorSchema,
  type LanguageCodeCaptionSelector,
} from "./language-code-caption-selector.js";

export type CaptionSelector = {
  /**
   * The specific language to extract from source, using the ISO 639-2 or ISO 639-3 three-letter
   * language code. If input is SCTE-27, complete this field and/or PID to select the caption
   * language to extract. If input is DVB-Sub and output is Burn-in, complete this field and/or PID
   * to select the caption language to extract. If input is DVB-Sub that is being passed through,
   * omit this field (and PID field); there is no way to extract a specific language with
   * pass-through captions.
   */
  customLanguageCode?: string;
  /**
   * The specific language to extract from source. If input is SCTE-27, complete this field and/or
   * PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in,
   * complete this field and/or PID to select the caption language to extract. If input is DVB-Sub
   * that is being passed through, omit this field (and PID field); there is no way to extract a
   * specific language with pass-through captions.
   */
  languageCode?: LanguageCodeCaptionSelector;
  sourceSettings?: CaptionSourceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionSelectorSchema: Schema<CaptionSelector> = s.object<CaptionSelector>(
  {
    customLanguageCode: s.optional(s.string()),
    languageCode: s.optional(s.lazy(() => languageCodeCaptionSelectorSchema)),
    sourceSettings: s.optional(s.lazy(() => captionSourceSettingsSchema)),
    _keysMap: {
      customLanguageCode: "CustomLanguageCode",
      languageCode: "LanguageCode",
      sourceSettings: "SourceSettings",
    },
  },
  { additionalProperties: s.json() },
);
