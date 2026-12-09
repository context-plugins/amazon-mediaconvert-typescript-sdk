import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify font outline color. Leave Outline color blank and set Style passthrough to enabled to use
 * the font outline color data from your input captions, if present.
 */
export const OutlineColor = {
  Black: "BLACK",
  White: "WHITE",
  Yellow: "YELLOW",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Auto: "AUTO",
} as const;
export type OutlineColor = (typeof OutlineColor)[keyof typeof OutlineColor] | (string & {});

export const outlineColorSchema: EnumSchema<OutlineColor> = s.enumOf<OutlineColor>(OutlineColor);
