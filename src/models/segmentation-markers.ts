import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random
 * Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current
 * timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of
 * segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable
 * specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the
 * adaptation field using a legacy proprietary format.
 */
export const SegmentationMarkers = {
  None: "NONE",
  RaiSegstart: "RAI_SEGSTART",
  RaiAdapt: "RAI_ADAPT",
  PsiSegstart: "PSI_SEGSTART",
  Ebp: "EBP",
  EbpLegacy: "EBP_LEGACY",
} as const;
export type SegmentationMarkers =
  | (typeof SegmentationMarkers)[keyof typeof SegmentationMarkers]
  | (string & {});

export const segmentationMarkersSchema: EnumSchema<SegmentationMarkers> =
  s.enumOf<SegmentationMarkers>(SegmentationMarkers);
