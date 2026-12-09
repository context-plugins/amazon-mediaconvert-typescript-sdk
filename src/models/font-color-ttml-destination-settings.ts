import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the captions text. If Style passthrough is set to enabled, leave blank or
 * set to Auto to pass through the font color from your input captions. If Style passthrough is set
 * to disabled, leave blank or set to Auto to use the default white.
 */
export const FontColorTtmlDestinationSettings = {
  White: "WHITE",
  Black: "BLACK",
  Yellow: "YELLOW",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Auto: "AUTO",
} as const;
export type FontColorTtmlDestinationSettings =
  | (typeof FontColorTtmlDestinationSettings)[keyof typeof FontColorTtmlDestinationSettings]
  | (string & {});

export const fontColorTtmlDestinationSettingsSchema: EnumSchema<FontColorTtmlDestinationSettings> =
  s.enumOf<FontColorTtmlDestinationSettings>(FontColorTtmlDestinationSettings);
