import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the
 * same class have similar image quality over the operating points that are valid for that class.
 */
export const BitrateClass = {
  BitrateClass100: "BITRATE_CLASS_100",
  BitrateClass140: "BITRATE_CLASS_140",
  BitrateClass200: "BITRATE_CLASS_200",
} as const;
export type BitrateClass = (typeof BitrateClass)[keyof typeof BitrateClass] | (string & {});

export const bitrateClassSchema: EnumSchema<BitrateClass> = s.enumOf<BitrateClass>(BitrateClass);
