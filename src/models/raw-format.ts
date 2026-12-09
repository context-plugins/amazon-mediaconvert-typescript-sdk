import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose
 * "No container" for the output container.
 */
export const RawFormat = {
  LatmLoas: "LATM_LOAS",
  None: "NONE",
} as const;
export type RawFormat = (typeof RawFormat)[keyof typeof RawFormat] | (string & {});

export const rawFormatSchema: EnumSchema<RawFormat> = s.enumOf<RawFormat>(RawFormat);
