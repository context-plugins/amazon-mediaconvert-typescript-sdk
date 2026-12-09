import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough
 * if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None
 * if you don't want those SCTE-35 markers in this output. When your input is an HLS manifest,
 * choose Manifest cues to pass through CUE markers in your HLS manifest as segment boundaries and
 * SCTE-35 markers in this output at each EXT-X-CUE-OUT splice point in the input manifest.
 */
export const Scte35Source = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
  ManifestCues: "MANIFEST_CUES",
} as const;
export type Scte35Source = (typeof Scte35Source)[keyof typeof Scte35Source] | (string & {});

export const scte35SourceSchema: EnumSchema<Scte35Source> = s.enumOf<Scte35Source>(Scte35Source);
