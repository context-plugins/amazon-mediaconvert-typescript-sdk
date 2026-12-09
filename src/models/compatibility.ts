import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set Compatibility mapping to Duplicate Stream, DolbyVision streams that have a backward
 * compatible base layer (e.g., DolbyVision 8.1) will cause a duplicate stream to be signaled in the
 * manifest as a duplicate stream. When you set Compatibility mapping to Supplemntal Codecs,
 * DolbyVision streams that have a backward compatible base layer (e.g., DolbyVision 8.1) will cause
 * the associate stream in the manifest to include a SUPPLEMENTAL_CODECS property.
 */
export const Compatibility = {
  DuplicateStream: "DUPLICATE_STREAM",
  SupplementalCodecs: "SUPPLEMENTAL_CODECS",
} as const;
export type Compatibility = (typeof Compatibility)[keyof typeof Compatibility] | (string & {});

export const compatibilitySchema: EnumSchema<Compatibility> = s.enumOf<Compatibility>(Compatibility);
