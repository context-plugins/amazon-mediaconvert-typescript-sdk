import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or
 * on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is
 * selected (segmentationMarkers is EBP or EBP_LEGACY).
 */
export const EbpPlacement = {
  VideoAndAudioPids: "VIDEO_AND_AUDIO_PIDS",
  VideoPid: "VIDEO_PID",
} as const;
export type EbpPlacement = (typeof EbpPlacement)[keyof typeof EbpPlacement] | (string & {});

export const ebpPlacementSchema: EnumSchema<EbpPlacement> = s.enumOf<EbpPlacement>(EbpPlacement);
