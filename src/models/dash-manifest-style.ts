import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a
 * SegmentTimeline for outputs that you also specify a Name modifier for: Keep the default value,
 * Basic. Note that if you do not specify a name modifier for an output, MediaConvert will not write
 * a SegmentTimeline for it. To write a common SegmentTimeline in the video AdaptationSet: Choose
 * Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that
 * does not share a common timeline. To write a video AdaptationSet for each different output
 * framerate, and a common SegmentTimelin
 */
export const DashManifestStyle = {
  Basic: "BASIC",
  Compact: "COMPACT",
  Distinct: "DISTINCT",
  Full: "FULL",
} as const;
export type DashManifestStyle = (typeof DashManifestStyle)[keyof typeof DashManifestStyle] | (string & {});

export const dashManifestStyleSchema: EnumSchema<DashManifestStyle> =
  s.enumOf<DashManifestStyle>(DashManifestStyle);
