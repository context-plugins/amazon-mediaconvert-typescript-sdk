import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert handles gaps between media segments in your TAMS source. Gaps can occur
 * in live streams due to network issues or other interruptions. Choose from the following options:
 * * Skip gaps - Default. Skip over gaps and join segments together. This creates a continuous
 * output with no blank frames, but may cause timeline discontinuities. * Fill with black - Insert
 * black frames to fill gaps between segments. This maintains timeline continuity but adds black
 * frames where content is missing. * Hold last frame - Repeat the last frame before a gap until the
 * next segment begins. This
 */
export const GapHandling = {
  SkipGaps: "SKIP_GAPS",
  FillWithBlack: "FILL_WITH_BLACK",
  HoldLastFrame: "HOLD_LAST_FRAME",
} as const;
export type GapHandling = (typeof GapHandling)[keyof typeof GapHandling] | (string & {});

export const gapHandlingSchema: EnumSchema<GapHandling> = s.enumOf<GapHandling>(GapHandling);
