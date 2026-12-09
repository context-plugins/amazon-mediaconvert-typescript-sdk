import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output
 * video bit rate depending on the frame rate of the output. Outputs with higher class values have
 * higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only
 * 4:2:2 chroma subsampling.
 */
export const AvcIntraClass = {
  Class50: "CLASS_50",
  Class100: "CLASS_100",
  Class200: "CLASS_200",
  Class4K2K: "CLASS_4K_2K",
} as const;
export type AvcIntraClass = (typeof AvcIntraClass)[keyof typeof AvcIntraClass] | (string & {});

export const avcIntraClassSchema: EnumSchema<AvcIntraClass> = s.enumOf<AvcIntraClass>(AvcIntraClass);
