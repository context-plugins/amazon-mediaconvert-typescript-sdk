import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the
 * manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line
 * is added for each Language Code you specify. Make sure to specify the languages in the order in
 * which they appear in the original source (if the source is embedded format) or the order of the
 * caption selectors (if the source is other than embedded). Otherwise, languages in the manifest
 * will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in
 * the manifest. Omit: Omit any C
 */
export const CaptionLanguageSetting = {
  Insert: "INSERT",
  Omit: "OMIT",
  None: "NONE",
} as const;
export type CaptionLanguageSetting =
  | (typeof CaptionLanguageSetting)[keyof typeof CaptionLanguageSetting]
  | (string & {});

export const captionLanguageSettingSchema: EnumSchema<CaptionLanguageSetting> =
  s.enumOf<CaptionLanguageSetting>(CaptionLanguageSetting);
