import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the type of the ID3 frame to use for ID3 timestamps in your output. To include ID3
 * timestamps: Specify PRIV or TDRL and set ID3 metadata to Passthrough. To exclude ID3 timestamps:
 * Set ID3 timestamp frame type to None.
 */
export const TimedMetadataId3Frame = {
  None: "NONE",
  Priv: "PRIV",
  Tdrl: "TDRL",
} as const;
export type TimedMetadataId3Frame =
  | (typeof TimedMetadataId3Frame)[keyof typeof TimedMetadataId3Frame]
  | (string & {});

export const timedMetadataId3FrameSchema: EnumSchema<TimedMetadataId3Frame> =
  s.enumOf<TimedMetadataId3Frame>(TimedMetadataId3Frame);
