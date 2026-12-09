import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Font script to Automatically determined, or leave blank, to automatically determine the font
 * script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese
 * (HANT) if your input font script uses Simplified or Traditional Chinese.
 */
export const FontScript = {
  Automatic: "AUTOMATIC",
  Hans: "HANS",
  Hant: "HANT",
} as const;
export type FontScript = (typeof FontScript)[keyof typeof FontScript] | (string & {});

export const fontScriptSchema: EnumSchema<FontScript> = s.enumOf<FontScript>(FontScript);
