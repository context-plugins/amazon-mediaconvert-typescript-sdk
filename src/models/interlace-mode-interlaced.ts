import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert
 * will create a progressive output.
 */
export const InterlaceModeInterlaced = {
  Interlaced: "INTERLACED",
  Progressive: "PROGRESSIVE",
} as const;
export type InterlaceModeInterlaced =
  | (typeof InterlaceModeInterlaced)[keyof typeof InterlaceModeInterlaced]
  | (string & {});

export const interlaceModeInterlacedSchema: EnumSchema<InterlaceModeInterlaced> =
  s.enumOf<InterlaceModeInterlaced>(InterlaceModeInterlaced);
