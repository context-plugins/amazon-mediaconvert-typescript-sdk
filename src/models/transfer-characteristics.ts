import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The color space transfer characteristics of the video track, defining the relationship between
 * linear light values and the encoded signal values. This affects brightness and contrast
 * reproduction.
 */
export const TransferCharacteristics = {
  Itu709: "ITU_709",
  Unspecified: "UNSPECIFIED",
  Reserved: "RESERVED",
  Itu470M: "ITU_470M",
  Itu470Bg: "ITU_470BG",
  Smpte170M: "SMPTE_170M",
  Smpte240M: "SMPTE_240M",
  Linear: "LINEAR",
  Log102: "LOG10_2",
  Loc1025: "LOC10_2_5",
  Iec6196624: "IEC_61966_2_4",
  Itu1361: "ITU_1361",
  Iec6196621: "IEC_61966_2_1",
  Itu202010Bit: "ITU_2020_10bit",
  Itu202012Bit: "ITU_2020_12bit",
  Smpte2084: "SMPTE_2084",
  Smpte4281: "SMPTE_428_1",
  AribB67: "ARIB_B67",
  Last: "LAST",
} as const;
export type TransferCharacteristics =
  | (typeof TransferCharacteristics)[keyof typeof TransferCharacteristics]
  | (string & {});

export const transferCharacteristicsSchema: EnumSchema<TransferCharacteristics> =
  s.enumOf<TransferCharacteristics>(TransferCharacteristics);
