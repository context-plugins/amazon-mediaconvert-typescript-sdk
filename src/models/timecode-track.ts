import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To include a timecode track in your MP4 output: Choose Enabled. MediaConvert writes the timecode
 * track in the Null Media Header box (NMHD), without any timecode text formatting information. You
 * can also specify dropframe or non-dropframe timecode under the Drop Frame Timecode setting. To
 * not include a timecode track: Keep the default value, Disabled.
 */
export const TimecodeTrack = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TimecodeTrack = (typeof TimecodeTrack)[keyof typeof TimecodeTrack] | (string & {});

export const timecodeTrackSchema: EnumSchema<TimecodeTrack> = s.enumOf<TimecodeTrack>(TimecodeTrack);
