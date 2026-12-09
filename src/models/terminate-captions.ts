import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * By default, the service terminates any unterminated captions at the end of each input. If you
 * want the caption to continue onto your next input, disable this setting.
 */
export const TerminateCaptions = {
  EndOfInput: "END_OF_INPUT",
  Disabled: "DISABLED",
} as const;
export type TerminateCaptions = (typeof TerminateCaptions)[keyof typeof TerminateCaptions] | (string & {});

export const terminateCaptionsSchema: EnumSchema<TerminateCaptions> =
  s.enumOf<TerminateCaptions>(TerminateCaptions);
