import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how you want MediaConvert to determine segment lengths in this output group. To use the
 * exact value that you specify under Segment length: Choose Exact. Note that this might result in
 * additional I-frames in the output GOP. To create segment lengths that are a multiple of the GOP:
 * Choose Multiple of GOP. MediaConvert will round up the segment lengths to match the next GOP
 * boundary. To have MediaConvert automatically determine a segment duration that is a multiple of
 * both the audio packets and the frame rates: Choose Match. When you do, also specify a target
 * segment duration under Segmen
 */
export const SegmentLengthControl = {
  Exact: "EXACT",
  GopMultiple: "GOP_MULTIPLE",
  Match: "MATCH",
} as const;
export type SegmentLengthControl =
  | (typeof SegmentLengthControl)[keyof typeof SegmentLengthControl]
  | (string & {});

export const segmentLengthControlSchema: EnumSchema<SegmentLengthControl> =
  s.enumOf<SegmentLengthControl>(SegmentLengthControl);
