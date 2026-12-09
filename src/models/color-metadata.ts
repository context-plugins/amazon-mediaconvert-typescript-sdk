import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose Insert for this setting to include color metadata in this output. Choose Ignore to exclude
 * color metadata from this output. If you don't specify a value, the service sets this to Insert by
 * default.
 */
export const ColorMetadata = {
  Ignore: "IGNORE",
  Insert: "INSERT",
} as const;
export type ColorMetadata = (typeof ColorMetadata)[keyof typeof ColorMetadata] | (string & {});

export const colorMetadataSchema: EnumSchema<ColorMetadata> = s.enumOf<ColorMetadata>(ColorMetadata);
