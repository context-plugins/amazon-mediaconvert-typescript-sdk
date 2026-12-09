import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the Dolby AC-4 dynamic range control (DRC) profile that MediaConvert uses when encoding
 * the metadata in the Dolby AC-4 stream for the specified decoder mode. For information about the
 * Dolby AC-4 DRC profiles, see the Dolby AC-4 specification.
 */
export const DynamicRangeCompressionPortableSpeakers = {
  None: "NONE",
  FilmStandard: "FILM_STANDARD",
  FilmLight: "FILM_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  Speech: "SPEECH",
} as const;
export type DynamicRangeCompressionPortableSpeakers =
  | (typeof DynamicRangeCompressionPortableSpeakers)[keyof typeof DynamicRangeCompressionPortableSpeakers]
  | (string & {});

export const dynamicRangeCompressionPortableSpeakersSchema: EnumSchema<DynamicRangeCompressionPortableSpeakers> =
  s.enumOf<DynamicRangeCompressionPortableSpeakers>(DynamicRangeCompressionPortableSpeakers);
