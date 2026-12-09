import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color space you want for this output. The service supports conversion between HDR
 * formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't
 * upgrade the dynamic range. The converted video has an HDR format, but visually appears the same
 * as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of
 * manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the
 * following color space metadata, which includes color primaries, transfer characteristics, and
 * matrix coefficients: * H
 */
export const ColorSpaceConversion = {
  None: "NONE",
  Force601: "FORCE_601",
  Force709: "FORCE_709",
  ForceHdr10: "FORCE_HDR10",
  ForceHlg2020: "FORCE_HLG_2020",
  ForceP3Dci: "FORCE_P3DCI",
  ForceP3D65Sdr: "FORCE_P3D65_SDR",
  ForceP3D65Hdr: "FORCE_P3D65_HDR",
} as const;
export type ColorSpaceConversion =
  | (typeof ColorSpaceConversion)[keyof typeof ColorSpaceConversion]
  | (string & {});

export const colorSpaceConversionSchema: EnumSchema<ColorSpaceConversion> =
  s.enumOf<ColorSpaceConversion>(ColorSpaceConversion);
