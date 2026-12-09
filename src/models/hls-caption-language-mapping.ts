import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeVariantShtxjhSchema,
  type LanguageCodeVariantShtxjh,
} from "./language-code-variant-shtxjh.js";

export type HlsCaptionLanguageMapping = {
  /** Caption channel. */
  captionChannel?: number;
  /**
   * Specify the language, using an ISO 639-2 three-letter code in all capital letters. You can find
   * a list of codes at: https://www.loc.gov/standards/iso639-2/php/code_list.php
   */
  customLanguageCode?: string;
  /**
   * Specify the language, using an ISO 639-2 three-letter code in all capital letters. You can find
   * a list of codes at: https://www.loc.gov/standards/iso639-2/php/code_list.php
   */
  languageCode?: LanguageCodeVariantShtxjh;
  /** Caption language description. */
  languageDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsCaptionLanguageMappingSchema: Schema<HlsCaptionLanguageMapping> =
  s.object<HlsCaptionLanguageMapping>(
    {
      captionChannel: s.optional(s.int()),
      customLanguageCode: s.optional(s.string()),
      languageCode: s.optional(s.lazy(() => languageCodeVariantShtxjhSchema)),
      languageDescription: s.optional(s.string()),
      _keysMap: {
        captionChannel: "CaptionChannel",
        customLanguageCode: "CustomLanguageCode",
        languageCode: "LanguageCode",
        languageDescription: "LanguageDescription",
      },
    },
    { additionalProperties: s.json() },
  );
