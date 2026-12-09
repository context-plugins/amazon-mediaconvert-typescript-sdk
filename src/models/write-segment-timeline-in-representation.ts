import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you enable Precise segment duration in DASH manifests, your DASH manifest shows precise
 * segment durations. The segment duration information appears inside the SegmentTimeline element,
 * inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment
 * durations in your DASH manifest are approximate. The segment duration information appears in the
 * duration attribute of the SegmentTemplate element.
 */
export const WriteSegmentTimelineInRepresentation = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type WriteSegmentTimelineInRepresentation =
  | (typeof WriteSegmentTimelineInRepresentation)[keyof typeof WriteSegmentTimelineInRepresentation]
  | (string & {});

export const writeSegmentTimelineInRepresentationSchema: EnumSchema<WriteSegmentTimelineInRepresentation> =
  s.enumOf<WriteSegmentTimelineInRepresentation>(WriteSegmentTimelineInRepresentation);
