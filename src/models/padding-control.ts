import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Unless you need Omneon compatibility: Keep the default value, None. To make this output
 * compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the
 * 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output
 * file doesn't expect this extra padding.
 */
export const PaddingControl = {
  Omneon: "OMNEON",
  None: "NONE",
} as const;
export type PaddingControl = (typeof PaddingControl)[keyof typeof PaddingControl] | (string & {});

export const paddingControlSchema: EnumSchema<PaddingControl> = s.enumOf<PaddingControl>(PaddingControl);
