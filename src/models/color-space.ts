import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If your input video has accurate color space metadata, or if you don't know about color space:
 * Keep the default value, Follow. MediaConvert will automatically detect your input color space. If
 * your input video has metadata indicating the wrong color space, or has missing metadata: Specify
 * the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering
 * Display Color Volume static metadata isn't present in your video stream, or if that metadata is
 * present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10
 * metadata settings. For more inf
 */
export const ColorSpace = {
  Follow: "FOLLOW",
  Rec601: "REC_601",
  Rec709: "REC_709",
  Hdr10: "HDR10",
  Hlg2020: "HLG_2020",
  P3Dci: "P3DCI",
  P3D65Sdr: "P3D65_SDR",
  P3D65Hdr: "P3D65_HDR",
} as const;
export type ColorSpace = (typeof ColorSpace)[keyof typeof ColorSpace] | (string & {});

export const colorSpaceSchema: EnumSchema<ColorSpace> = s.enumOf<ColorSpace>(ColorSpace);
