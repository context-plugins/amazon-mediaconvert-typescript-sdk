import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we
 * recommend that you use the mode-specific settings instead of Dynamic range compression profile.
 * The mode-specific settings are Dynamic range compression profile, line mode and Dynamic range
 * compression profile, RF mode. Note that when you specify values for all three settings,
 * MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do
 * use this setting instead of the mode-specific settings, choose None to leave out DRC signaling.
 * Keep the default Film standard to
 */
export const DynamicRangeCompressionProfile = {
  FilmStandard: "FILM_STANDARD",
  None: "NONE",
} as const;
export type DynamicRangeCompressionProfile =
  | (typeof DynamicRangeCompressionProfile)[keyof typeof DynamicRangeCompressionProfile]
  | (string & {});

export const dynamicRangeCompressionProfileSchema: EnumSchema<DynamicRangeCompressionProfile> =
  s.enumOf<DynamicRangeCompressionProfile>(DynamicRangeCompressionProfile);
