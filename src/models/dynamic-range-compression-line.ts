import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding
 * the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you
 * use this setting, MediaConvert ignores any value you provide for Dynamic range compression
 * profile. For information about the Dolby Digital DRC operating modes and profiles, see the
 * Dynamic Range Control chapter of the Dolby Metadata Guide at
 * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.
 */
export const DynamicRangeCompressionLine = {
  FilmStandard: "FILM_STANDARD",
  FilmLight: "FILM_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  Speech: "SPEECH",
  None: "NONE",
} as const;
export type DynamicRangeCompressionLine =
  | (typeof DynamicRangeCompressionLine)[keyof typeof DynamicRangeCompressionLine]
  | (string & {});

export const dynamicRangeCompressionLineSchema: EnumSchema<DynamicRangeCompressionLine> =
  s.enumOf<DynamicRangeCompressionLine>(DynamicRangeCompressionLine);
