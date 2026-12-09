import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from
 * this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do,
 * also specify the offset coordinates of the display window with DDS x-coordinate and DDS
 * y-coordinate. To include the DDS, but not include display window data: Choose No display window.
 * When you do, you can write position metadata to the page composition segment (PCS) with DDS
 * x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less,
 * MediaConvert doesn't include the DDS,
 */
export const DdsHandling = {
  None: "NONE",
  Specified: "SPECIFIED",
  NoDisplayWindow: "NO_DISPLAY_WINDOW",
  SpecifiedOptimal: "SPECIFIED_OPTIMAL",
} as const;
export type DdsHandling = (typeof DdsHandling)[keyof typeof DdsHandling] | (string & {});

export const ddsHandlingSchema: EnumSchema<DdsHandling> = s.enumOf<DdsHandling>(DdsHandling);
