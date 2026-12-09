import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert
 * generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to
 * FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in
 * thumbnailInterval. If set to FOLLOW_SEGMENTATION, MediaConvert generates thumbnail playlist
 * entries that align exactly with video segment boundaries. FOLLOW_SEGMENTATION requires 1x1
 * tiling.
 */
export const IntervalCadence = {
  FollowIframe: "FOLLOW_IFRAME",
  FollowCustom: "FOLLOW_CUSTOM",
  FollowSegmentation: "FOLLOW_SEGMENTATION",
} as const;
export type IntervalCadence = (typeof IntervalCadence)[keyof typeof IntervalCadence] | (string & {});

export const intervalCadenceSchema: EnumSchema<IntervalCadence> = s.enumOf<IntervalCadence>(IntervalCadence);
