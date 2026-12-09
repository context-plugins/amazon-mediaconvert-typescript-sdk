import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputClipping = {
  /**
   * Set End timecode to the end of the portion of the input you are clipping. The frame
   * corresponding to the End timecode value is included in the clip. Start timecode or End timecode
   * may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the
   * hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value,
   * take into account your setting for timecode source under input settings. For example, if you
   * have embedded timecodes that start at 01:00:00:00 and you want your clip to end six minutes
   * into the video, use 01:06:00:00.
   */
  endTimecode?: string;
  /**
   * Set Start timecode to the beginning of the portion of the input you are clipping. The frame
   * corresponding to the Start timecode value is included in the clip. Start timecode or End
   * timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH
   * is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this
   * value, take into account your setting for Input timecode source. For example, if you have
   * embedded timecodes that start at 01:00:00:00 and you want your clip to begin five minutes into
   * the video, use 01:05:00:00.
   */
  startTimecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputClippingSchema: Schema<InputClipping> = s.object<InputClipping>(
  {
    endTimecode: s.optional(s.string()),
    startTimecode: s.optional(s.string()),
    _keysMap: {
      endTimecode: "EndTimecode",
      startTimecode: "StartTimecode",
    },
  },
  { additionalProperties: s.json() },
);
