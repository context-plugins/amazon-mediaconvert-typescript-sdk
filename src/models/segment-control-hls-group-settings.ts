import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses
 * #EXT-X-BYTERANGE tags to index segment for playback.
 */
export const SegmentControlHlsGroupSettings = {
  SingleFile: "SINGLE_FILE",
  SegmentedFiles: "SEGMENTED_FILES",
} as const;
export type SegmentControlHlsGroupSettings =
  | (typeof SegmentControlHlsGroupSettings)[keyof typeof SegmentControlHlsGroupSettings]
  | (string & {});

export const segmentControlHlsGroupSettingsSchema: EnumSchema<SegmentControlHlsGroupSettings> =
  s.enumOf<SegmentControlHlsGroupSettings>(SegmentControlHlsGroupSettings);
