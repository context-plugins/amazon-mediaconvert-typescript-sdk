import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set ID3 metadata to Passthrough to include ID3 metadata in this output. This includes ID3
 * metadata from the following features: ID3 timestamp period, and Custom ID3 metadata inserter. To
 * exclude this ID3 metadata in this output: set ID3 metadata to None or leave blank.
 */
export const TimedMetadataM3U8Settings = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
} as const;
export type TimedMetadataM3U8Settings =
  | (typeof TimedMetadataM3U8Settings)[keyof typeof TimedMetadataM3U8Settings]
  | (string & {});

export const timedMetadataM3U8SettingsSchema: EnumSchema<TimedMetadataM3U8Settings> =
  s.enumOf<TimedMetadataM3U8Settings>(TimedMetadataM3U8Settings);
