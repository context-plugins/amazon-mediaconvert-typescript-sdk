import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the captions text. Leave Font color blank and set Style passthrough to
 * enabled to use the font color data from your input captions, if present. Within your job
 * settings, all of your DVB-Sub settings must be identical.
 */
export const FontColorDvbSubDestinationSettings = {
  White: "WHITE",
  Black: "BLACK",
  Yellow: "YELLOW",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Hex: "HEX",
  Auto: "AUTO",
} as const;
export type FontColorDvbSubDestinationSettings =
  | (typeof FontColorDvbSubDestinationSettings)[keyof typeof FontColorDvbSubDestinationSettings]
  | (string & {});

export const fontColorDvbSubDestinationSettingsSchema: EnumSchema<FontColorDvbSubDestinationSettings> =
  s.enumOf<FontColorDvbSubDestinationSettings>(FontColorDvbSubDestinationSettings);
