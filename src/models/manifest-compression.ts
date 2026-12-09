import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to GZIP, compresses HLS playlist. */
export const ManifestCompression = {
  Gzip: "GZIP",
  None: "NONE",
} as const;
export type ManifestCompression =
  | (typeof ManifestCompression)[keyof typeof ManifestCompression]
  | (string & {});

export const manifestCompressionSchema: EnumSchema<ManifestCompression> =
  s.enumOf<ManifestCompression>(ManifestCompression);
