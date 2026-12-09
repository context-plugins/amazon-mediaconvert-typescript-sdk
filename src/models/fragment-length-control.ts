import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how you want MediaConvert to determine the fragment length. Choose Exact to have the
 * encoder use the exact length that you specify with the setting Fragment length. This might result
 * in extra I-frames. Choose Multiple of GOP to have the encoder round up the segment lengths to
 * match the next GOP boundary.
 */
export const FragmentLengthControl = {
  Exact: "EXACT",
  GopMultiple: "GOP_MULTIPLE",
} as const;
export type FragmentLengthControl =
  | (typeof FragmentLengthControl)[keyof typeof FragmentLengthControl]
  | (string & {});

export const fragmentLengthControlSchema: EnumSchema<FragmentLengthControl> =
  s.enumOf<FragmentLengthControl>(FragmentLengthControl);
