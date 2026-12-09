import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how SPS and PPS NAL units are written in your output MP4 container, according to ISO/IEC
 * 14496-15. If the location of these parameters doesn't matter in your workflow: Keep the default
 * value, AVC1. MediaConvert writes SPS and PPS NAL units in the sample description ('stsd') box
 * (but not into samples directly). To write SPS and PPS NAL units directly into samples (but not in
 * the 'stsd' box): Choose AVC3. When you do, note that your output might not play properly with
 * some downstream systems or players.
 */
export const WriteMp4PackagingType = {
  Avc1: "AVC1",
  Avc3: "AVC3",
} as const;
export type WriteMp4PackagingType =
  | (typeof WriteMp4PackagingType)[keyof typeof WriteMp4PackagingType]
  | (string & {});

export const writeMp4PackagingTypeSchema: EnumSchema<WriteMp4PackagingType> =
  s.enumOf<WriteMp4PackagingType>(WriteMp4PackagingType);
