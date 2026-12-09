import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether the Text spacing in your captions is set by the captions grid, or varies
 * depending on letter width. Choose fixed grid to conform to the spacing specified in the captions
 * file more accurately. Choose proportional to make the text easier to read for closed captions.
 * Within your job settings, all of your DVB-Sub settings must be identical.
 */
export const TeletextSpacingDvbSubDestinationSettings = {
  FixedGrid: "FIXED_GRID",
  Proportional: "PROPORTIONAL",
  Auto: "AUTO",
} as const;
export type TeletextSpacingDvbSubDestinationSettings =
  | (typeof TeletextSpacingDvbSubDestinationSettings)[keyof typeof TeletextSpacingDvbSubDestinationSettings]
  | (string & {});

export const teletextSpacingDvbSubDestinationSettingsSchema: EnumSchema<TeletextSpacingDvbSubDestinationSettings> =
  s.enumOf<TeletextSpacingDvbSubDestinationSettings>(TeletextSpacingDvbSubDestinationSettings);
