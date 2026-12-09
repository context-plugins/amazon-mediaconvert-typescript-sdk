import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify which outputs use this 3D LUT, according to their color space. */
export const OutputColorSpace = {
  Follow: "FOLLOW",
  Rec601: "REC_601",
  Rec709: "REC_709",
  Hdr10: "HDR10",
  Hlg2020: "HLG_2020",
  P3Dci: "P3DCI",
  P3D65Sdr: "P3D65_SDR",
  P3D65Hdr: "P3D65_HDR",
} as const;
export type OutputColorSpace = (typeof OutputColorSpace)[keyof typeof OutputColorSpace] | (string & {});

export const outputColorSpaceSchema: EnumSchema<OutputColorSpace> =
  s.enumOf<OutputColorSpace>(OutputColorSpace);
