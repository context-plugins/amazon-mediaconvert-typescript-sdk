import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting only when your output video stream has B-frames, which causes the initial
 * presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how
 * MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial
 * PTS when you want MediaConvert to use the initial PTS as the first time stamp in the manifest.
 * Choose Zero-based to have MediaConvert ignore the initial PTS in the video stream and instead
 * write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the
 * time stamps in your DASH manif
 */
export const PtsOffsetHandlingForBFrames = {
  ZeroBased: "ZERO_BASED",
  MatchInitialPts: "MATCH_INITIAL_PTS",
} as const;
export type PtsOffsetHandlingForBFrames =
  | (typeof PtsOffsetHandlingForBFrames)[keyof typeof PtsOffsetHandlingForBFrames]
  | (string & {});

export const ptsOffsetHandlingForBFramesSchema: EnumSchema<PtsOffsetHandlingForBFrames> =
  s.enumOf<PtsOffsetHandlingForBFrames>(PtsOffsetHandlingForBFrames);
