import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same
 * class have similar image quality over the operating points that are valid for that class.
 */
export const XavcClass = {
  Class100: "CLASS_100",
  Class300: "CLASS_300",
  Class480: "CLASS_480",
} as const;
export type XavcClass = (typeof XavcClass)[keyof typeof XavcClass] | (string & {});

export const xavcClassSchema: EnumSchema<XavcClass> = s.enumOf<XavcClass>(XavcClass);
