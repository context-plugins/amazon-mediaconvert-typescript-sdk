import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether the text spacing in your captions is set by the captions grid, or varies
 * depending on letter width. Choose fixed grid to conform to the spacing specified in the captions
 * file more accurately. Choose proportional to make the text easier to read for closed captions.
 */
export const TeletextSpacing = {
  FixedGrid: "FIXED_GRID",
  Proportional: "PROPORTIONAL",
  Auto: "AUTO",
} as const;
export type TeletextSpacing = (typeof TeletextSpacing)[keyof typeof TeletextSpacing] | (string & {});

export const teletextSpacingSchema: EnumSchema<TeletextSpacing> = s.enumOf<TeletextSpacing>(TeletextSpacing);
