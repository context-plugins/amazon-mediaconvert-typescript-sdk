import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To include ID3 metadata in this output: Set ID3 metadata to Passthrough. Specify this ID3
 * metadata in Custom ID3 metadata inserter. MediaConvert writes each instance of ID3 metadata in a
 * separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None or
 * leave blank.
 */
export const TimedMetadata = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
} as const;
export type TimedMetadata = (typeof TimedMetadata)[keyof typeof TimedMetadata] | (string & {});

export const timedMetadataSchema: EnumSchema<TimedMetadata> = s.enumOf<TimedMetadata>(TimedMetadata);
