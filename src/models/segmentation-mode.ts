import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose how MediaConvert determines segment boundaries when you passthrough video to a segmented
 * ABR output (HLS, DASH, or CMAF). This setting applies only to ABR outputs. Keep the default
 * value, Auto, to let MediaConvert choose based on your input: when your input is a segmented HLS
 * or DASH source, MediaConvert reproduces your input's own segment boundaries, with one output
 * segment per input segment; for all other inputs, MediaConvert places boundaries by duration,
 * cutting at the first eligible IDR-frame at or after each configured Segment length or Fragment
 * length target. Choose Duration base
 */
export const SegmentationMode = {
  Auto: "AUTO",
  DurationBased: "DURATION_BASED",
  GopCount: "GOP_COUNT",
} as const;
export type SegmentationMode = (typeof SegmentationMode)[keyof typeof SegmentationMode] | (string & {});

export const segmentationModeSchema: EnumSchema<SegmentationMode> =
  s.enumOf<SegmentationMode>(SegmentationMode);
