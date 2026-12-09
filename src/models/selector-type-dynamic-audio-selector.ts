import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify which audio tracks to dynamically select from your source. To select all audio tracks:
 * Keep the default value, All tracks. To select all audio tracks with a specific language code:
 * Choose Language code. When you do, you must also specify a language code under the Language code
 * setting. If there is no matching Language code in your source, then no track will be selected.
 */
export const SelectorTypeDynamicAudioSelector = {
  AllTracks: "ALL_TRACKS",
  LanguageCode: "LANGUAGE_CODE",
} as const;
export type SelectorTypeDynamicAudioSelector =
  | (typeof SelectorTypeDynamicAudioSelector)[keyof typeof SelectorTypeDynamicAudioSelector]
  | (string & {});

export const selectorTypeDynamicAudioSelectorSchema: EnumSchema<SelectorTypeDynamicAudioSelector> =
  s.enumOf<SelectorTypeDynamicAudioSelector>(SelectorTypeDynamicAudioSelector);
