import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough.
 * MediaConvert reads KLV metadata present in your input and passes it through to the output
 * transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave
 * blank.
 */
export const KlvMetadataM2TsSettings = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
} as const;
export type KlvMetadataM2TsSettings =
  | (typeof KlvMetadataM2TsSettings)[keyof typeof KlvMetadataM2TsSettings]
  | (string & {});

export const klvMetadataM2TsSettingsSchema: EnumSchema<KlvMetadataM2TsSettings> =
  s.enumOf<KlvMetadataM2TsSettings>(KlvMetadataM2TsSettings);
