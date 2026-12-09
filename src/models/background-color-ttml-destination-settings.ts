import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the rectangle behind the captions. If Style passthrough is set to enabled,
 * leave blank or set to Auto to pass through the background color from your input captions. If
 * Style passthrough is set to disabled, leave blank or set to Auto to use the default black.
 */
export const BackgroundColorTtmlDestinationSettings = {
  None: "NONE",
  Black: "BLACK",
  White: "WHITE",
  Auto: "AUTO",
} as const;
export type BackgroundColorTtmlDestinationSettings =
  | (typeof BackgroundColorTtmlDestinationSettings)[keyof typeof BackgroundColorTtmlDestinationSettings]
  | (string & {});

export const backgroundColorTtmlDestinationSettingsSchema: EnumSchema<BackgroundColorTtmlDestinationSettings> =
  s.enumOf<BackgroundColorTtmlDestinationSettings>(BackgroundColorTtmlDestinationSettings);
