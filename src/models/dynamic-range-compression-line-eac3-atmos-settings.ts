import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the
 * metadata in the Dolby stream for the line operating mode. Default value: Film light Related
 * setting: To have MediaConvert use the value you specify here, keep the default value, Custom for
 * the setting Dynamic range control. Otherwise, MediaConvert ignores Dynamic range compression
 * line. For information about the Dolby DRC operating modes and profiles, see the Dynamic Range
 * Control chapter of the Dolby Metadata Guide at
 * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guid
 */
export const DynamicRangeCompressionLineEac3AtmosSettings = {
  None: "NONE",
  FilmStandard: "FILM_STANDARD",
  FilmLight: "FILM_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  Speech: "SPEECH",
} as const;
export type DynamicRangeCompressionLineEac3AtmosSettings =
  | (typeof DynamicRangeCompressionLineEac3AtmosSettings)[keyof typeof DynamicRangeCompressionLineEac3AtmosSettings]
  | (string & {});

export const dynamicRangeCompressionLineEac3AtmosSettingsSchema: EnumSchema<DynamicRangeCompressionLineEac3AtmosSettings> =
  s.enumOf<DynamicRangeCompressionLineEac3AtmosSettings>(DynamicRangeCompressionLineEac3AtmosSettings);
