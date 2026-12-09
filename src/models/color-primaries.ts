import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The color space primaries of the video track, defining the red, green, and blue color coordinates
 * used for the video. This information helps ensure accurate color reproduction during playback and
 * transcoding.
 */
export const ColorPrimaries = {
  Itu709: "ITU_709",
  Unspecified: "UNSPECIFIED",
  Reserved: "RESERVED",
  Itu470M: "ITU_470M",
  Itu470Bg: "ITU_470BG",
  Smpte170M: "SMPTE_170M",
  Smpte240M: "SMPTE_240M",
  GenericFilm: "GENERIC_FILM",
  Itu2020: "ITU_2020",
  Smpte4281: "SMPTE_428_1",
  Smpte4312: "SMPTE_431_2",
  SmpteEg4321: "SMPTE_EG_432_1",
  Ipt: "IPT",
  Smpte2067Xyz: "SMPTE_2067XYZ",
  Ebu3213E: "EBU_3213_E",
  Last: "LAST",
} as const;
export type ColorPrimaries = (typeof ColorPrimaries)[keyof typeof ColorPrimaries] | (string & {});

export const colorPrimariesSchema: EnumSchema<ColorPrimaries> = s.enumOf<ColorPrimaries>(ColorPrimaries);
