import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify which source for language code takes precedence for this audio track. When you choose
 * Follow input, the service uses the language code from the input track if it's present. If there's
 * no languge code on the input track, the service uses the code that you specify in the setting
 * Language code. When you choose Use configured, the service uses the language code that you
 * specify.
 */
export const LanguageCodeControl = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type LanguageCodeControl =
  | (typeof LanguageCodeControl)[keyof typeof LanguageCodeControl]
  | (string & {});

export const languageCodeControlSchema: EnumSchema<LanguageCodeControl> =
  s.enumOf<LanguageCodeControl>(LanguageCodeControl);
