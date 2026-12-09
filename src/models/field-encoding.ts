import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have
 * MediaConvert use PAFF encoding for interlaced outputs. Choose Force field to disable PAFF
 * encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have
 * MediaConvert use MBAFF encoding for interlaced outputs.
 */
export const FieldEncoding = {
  Paff: "PAFF",
  ForceField: "FORCE_FIELD",
  Mbaff: "MBAFF",
} as const;
export type FieldEncoding = (typeof FieldEncoding)[keyof typeof FieldEncoding] | (string & {});

export const fieldEncodingSchema: EnumSchema<FieldEncoding> = s.enumOf<FieldEncoding>(FieldEncoding);
