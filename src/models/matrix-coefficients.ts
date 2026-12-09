import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The color space matrix coefficients of the video track, defining how RGB color values are
 * converted to and from YUV color space. This affects color accuracy during encoding and decoding
 * processes.
 */
export const MatrixCoefficients = {
  Rgb: "RGB",
  Itu709: "ITU_709",
  Unspecified: "UNSPECIFIED",
  Reserved: "RESERVED",
  Fcc: "FCC",
  Itu470Bg: "ITU_470BG",
  Smpte170M: "SMPTE_170M",
  Smpte240M: "SMPTE_240M",
  YCgCo: "YCgCo",
  Itu2020Ncl: "ITU_2020_NCL",
  Itu2020Cl: "ITU_2020_CL",
  Smpte2085: "SMPTE_2085",
  CdNcl: "CD_NCL",
  CdCl: "CD_CL",
  Itu2100ICtCp: "ITU_2100ICtCp",
  Ipt: "IPT",
  Ebu3213: "EBU3213",
  Last: "LAST",
} as const;
export type MatrixCoefficients = (typeof MatrixCoefficients)[keyof typeof MatrixCoefficients] | (string & {});

export const matrixCoefficientsSchema: EnumSchema<MatrixCoefficients> =
  s.enumOf<MatrixCoefficients>(MatrixCoefficients);
