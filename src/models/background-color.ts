import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the rectangle behind the captions. Leave background color blank and set
 * Style passthrough to enabled to use the background color data from your input captions, if
 * present.
 */
export const BackgroundColor = {
  None: "NONE",
  Black: "BLACK",
  White: "WHITE",
  Auto: "AUTO",
} as const;
export type BackgroundColor = (typeof BackgroundColor)[keyof typeof BackgroundColor] | (string & {});

export const backgroundColorSchema: EnumSchema<BackgroundColor> = s.enumOf<BackgroundColor>(BackgroundColor);
