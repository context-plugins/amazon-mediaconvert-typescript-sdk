import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Font script to Automatically determined, or leave blank, to automatically determine the font
 * script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese
 * (HANT) if your input font script uses Simplified or Traditional Chinese. Within your job
 * settings, all of your DVB-Sub settings must be identical.
 */
export const FontScriptDvbSubDestinationSettings = {
  Automatic: "AUTOMATIC",
  Hans: "HANS",
  Hant: "HANT",
} as const;
export type FontScriptDvbSubDestinationSettings =
  | (typeof FontScriptDvbSubDestinationSettings)[keyof typeof FontScriptDvbSubDestinationSettings]
  | (string & {});

export const fontScriptDvbSubDestinationSettingsSchema: EnumSchema<FontScriptDvbSubDestinationSettings> =
  s.enumOf<FontScriptDvbSubDestinationSettings>(FontScriptDvbSubDestinationSettings);
