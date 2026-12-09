import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The
 * interval between these additional markers will be fixed, and will be slightly shorter than the
 * video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be
 * inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is
 * EBP or EBP_LEGACY).
 */
export const EbpAudioInterval = {
  VideoAndFixedIntervals: "VIDEO_AND_FIXED_INTERVALS",
  VideoInterval: "VIDEO_INTERVAL",
} as const;
export type EbpAudioInterval = (typeof EbpAudioInterval)[keyof typeof EbpAudioInterval] | (string & {});

export const ebpAudioIntervalSchema: EnumSchema<EbpAudioInterval> =
  s.enumOf<EbpAudioInterval>(EbpAudioInterval);
