import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the font weight of the caption text. If Style passthrough is set to enabled, leave blank
 * to pass through the font weight from your input captions. If Style passthrough is set to
 * disabled, leave blank to use the default normal weight.
 */
export const FontWeight = {
  Normal: "NORMAL",
  Bold: "BOLD",
} as const;
export type FontWeight = (typeof FontWeight)[keyof typeof FontWeight] | (string & {});

export const fontWeightSchema: EnumSchema<FontWeight> = s.enumOf<FontWeight>(FontWeight);
