import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the .m3u8 manifest file should be generated for this HLS output group. */
export const OutputSelection = {
  ManifestsAndSegments: "MANIFESTS_AND_SEGMENTS",
  SegmentsOnly: "SEGMENTS_ONLY",
} as const;
export type OutputSelection = (typeof OutputSelection)[keyof typeof OutputSelection] | (string & {});

export const outputSelectionSchema: EnumSchema<OutputSelection> = s.enumOf<OutputSelection>(OutputSelection);
