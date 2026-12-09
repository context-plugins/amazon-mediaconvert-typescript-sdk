import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough.
 * MediaConvert reads KLV metadata present in your input and writes each instance to a separate
 * event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set
 * KLV metadata insertion to None or leave blank.
 */
export const KlvMetadata = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
} as const;
export type KlvMetadata = (typeof KlvMetadata)[keyof typeof KlvMetadata] | (string & {});

export const klvMetadataSchema: EnumSchema<KlvMetadata> = s.enumOf<KlvMetadata>(KlvMetadata);
