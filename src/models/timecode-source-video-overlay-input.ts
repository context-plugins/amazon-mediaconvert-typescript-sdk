import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the timecode source for your video overlay input clips. To use the timecode present in
 * your video overlay: Choose Embedded. To use a zerobased timecode: Choose Start at 0. To choose a
 * timecode: Choose Specified start. When you do, enter the starting timecode in Start timecode. If
 * you don't specify a value for Timecode source, MediaConvert uses Embedded by default.
 */
export const TimecodeSourceVideoOverlayInput = {
  Embedded: "EMBEDDED",
  Zerobased: "ZEROBASED",
  Specifiedstart: "SPECIFIEDSTART",
} as const;
export type TimecodeSourceVideoOverlayInput =
  | (typeof TimecodeSourceVideoOverlayInput)[keyof typeof TimecodeSourceVideoOverlayInput]
  | (string & {});

export const timecodeSourceVideoOverlayInputSchema: EnumSchema<TimecodeSourceVideoOverlayInput> =
  s.enumOf<TimecodeSourceVideoOverlayInput>(TimecodeSourceVideoOverlayInput);
