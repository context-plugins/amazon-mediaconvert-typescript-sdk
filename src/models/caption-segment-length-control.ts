import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Caption segment length control to Match video to create caption segments that align with the
 * video segments from the first video output in this output group. For example, if the video
 * segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default
 * setting, Large segments to create caption segments that are 300 seconds long.
 */
export const CaptionSegmentLengthControl = {
  LargeSegments: "LARGE_SEGMENTS",
  MatchVideo: "MATCH_VIDEO",
} as const;
export type CaptionSegmentLengthControl =
  | (typeof CaptionSegmentLengthControl)[keyof typeof CaptionSegmentLengthControl]
  | (string & {});

export const captionSegmentLengthControlSchema: EnumSchema<CaptionSegmentLengthControl> =
  s.enumOf<CaptionSegmentLengthControl>(CaptionSegmentLengthControl);
