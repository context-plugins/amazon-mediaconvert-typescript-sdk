import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the burned-in captions text. Leave Font color blank and set Style
 * passthrough to enabled to use the font color data from your input captions, if present.
 */
export const FontColor = {
  White: "WHITE",
  Black: "BLACK",
  Yellow: "YELLOW",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Hex: "HEX",
  Auto: "AUTO",
} as const;
export type FontColor = (typeof FontColor)[keyof typeof FontColor] | (string & {});

export const fontColorSchema: EnumSchema<FontColor> = s.enumOf<FontColor>(FontColor);
