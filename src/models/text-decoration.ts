import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the text decoration of the caption text. If Style passthrough is set to enabled, leave
 * blank to pass through the text decoration from your input captions. If Style passthrough is set
 * to disabled, leave blank to use the default of none.
 */
export const TextDecoration = {
  None: "NONE",
  Underline: "UNDERLINE",
} as const;
export type TextDecoration = (typeof TextDecoration)[keyof typeof TextDecoration] | (string & {});

export const textDecorationSchema: EnumSchema<TextDecoration> = s.enumOf<TextDecoration>(TextDecoration);
