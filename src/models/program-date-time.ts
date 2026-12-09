import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated
 * as follows: either the program date and time are initialized using the input timecode source, or
 * the time is initialized using the input timecode source and the date is initialized using the
 * timestamp_offset.
 */
export const ProgramDateTime = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type ProgramDateTime = (typeof ProgramDateTime)[keyof typeof ProgramDateTime] | (string & {});

export const programDateTimeSchema: EnumSchema<ProgramDateTime> = s.enumOf<ProgramDateTime>(ProgramDateTime);
