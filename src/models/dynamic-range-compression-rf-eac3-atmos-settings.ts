import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the
 * metadata in the Dolby stream for the RF operating mode. Default value: Film light Related
 * setting: To have MediaConvert use the value you specify here, keep the default value, Custom for
 * the setting Dynamic range control. Otherwise, MediaConvert ignores Dynamic range compression RF.
 * For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control
 * chapter of the Dolby Metadata Guide at
 * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pd
 */
export const DynamicRangeCompressionRfEac3AtmosSettings = {
  None: "NONE",
  FilmStandard: "FILM_STANDARD",
  FilmLight: "FILM_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  Speech: "SPEECH",
} as const;
export type DynamicRangeCompressionRfEac3AtmosSettings =
  | (typeof DynamicRangeCompressionRfEac3AtmosSettings)[keyof typeof DynamicRangeCompressionRfEac3AtmosSettings]
  | (string & {});

export const dynamicRangeCompressionRfEac3AtmosSettingsSchema: EnumSchema<DynamicRangeCompressionRfEac3AtmosSettings> =
  s.enumOf<DynamicRangeCompressionRfEac3AtmosSettings>(DynamicRangeCompressionRfEac3AtmosSettings);
