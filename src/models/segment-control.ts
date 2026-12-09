import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to SINGLE_FILE, a single output file is generated, which is internally segmented using
 * the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will
 * be created.
 */
export const SegmentControl = {
  SingleFile: "SINGLE_FILE",
  SegmentedFiles: "SEGMENTED_FILES",
} as const;
export type SegmentControl = (typeof SegmentControl)[keyof typeof SegmentControl] | (string & {});

export const segmentControlSchema: EnumSchema<SegmentControl> = s.enumOf<SegmentControl>(SegmentControl);
