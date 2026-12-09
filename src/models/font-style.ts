import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the font style of the caption text. If Style passthrough is set to enabled, leave blank
 * to pass through the font style from your input captions. If Style passthrough is set to disabled,
 * leave blank to use the default normal style.
 */
export const FontStyle = {
  Normal: "NORMAL",
  Italic: "ITALIC",
} as const;
export type FontStyle = (typeof FontStyle)[keyof typeof FontStyle] | (string & {});

export const fontStyleSchema: EnumSchema<FontStyle> = s.enumOf<FontStyle>(FontStyle);
