import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify font outline color. Leave Outline color blank and set Style passthrough to enabled to use
 * the font outline color data from your input captions, if present. Within your job settings, all
 * of your DVB-Sub settings must be identical.
 */
export const OutlineColorDvbSubDestinationSettings = {
  Black: "BLACK",
  White: "WHITE",
  Yellow: "YELLOW",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Auto: "AUTO",
} as const;
export type OutlineColorDvbSubDestinationSettings =
  | (typeof OutlineColorDvbSubDestinationSettings)[keyof typeof OutlineColorDvbSubDestinationSettings]
  | (string & {});

export const outlineColorDvbSubDestinationSettingsSchema: EnumSchema<OutlineColorDvbSubDestinationSettings> =
  s.enumOf<OutlineColorDvbSubDestinationSettings>(OutlineColorDvbSubDestinationSettings);
