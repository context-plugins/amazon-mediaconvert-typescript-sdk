import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTimecodeConfigSchema, type SourceTimecodeConfig } from "./source-timecode-config.js";

export type TimecodeConfig = {
  /**
   * If you use an editing platform that relies on an anchor timecode, use Anchor Timecode to
   * specify a timecode that will match the input video frame to the output video frame. Use 24-hour
   * format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF). This setting ignores frame rate
   * conversion. System behavior for Anchor Timecode varies depending on your setting for Source. *
   * If Source is set to Specified Start, the first input frame is the specified value in Start
   * Timecode. Anchor Timecode and Start Timecode are used calculate output timecode. * If Source is
   * set to Start at 0 the first frame is 00:00:
   */
  anchor?: string;
  /**
   * Use Source to set how timecodes are handled within this job. To make sure that your video,
   * audio, captions, and markers are synchronized and that time-based features, such as image
   * inserter, work correctly, choose the Timecode source option that matches your assets. All
   * timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded - Use the
   * timecode that is in the input video. If no embedded timecode is in the source, the service will
   * use Start at 0 instead. * Start at 0 - Set the timecode of the initial frame to 00:00:00:00. *
   * Specified Start - Set the timecode of the initial
   */
  source?: SourceTimecodeConfig;
  /**
   * Only use when you set Source to Specified start. Use Start timecode to specify the timecode for
   * the initial frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF).
   */
  start?: string;
  /**
   * Only applies to outputs that support program-date-time stamp. Use Timestamp offset to overwrite
   * the timecode date without affecting the time and frame number. Provide the new date as a string
   * in the format "yyyy-mm-dd". To use Timestamp offset, you must also enable Insert
   * program-date-time in the output settings. For example, if the date part of your timecodes is
   * 2002-1-25 and you want to change it to one year later, set Timestamp offset to 2003-1-25.
   */
  timestampOffset?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timecodeConfigSchema: Schema<TimecodeConfig> = s.object<TimecodeConfig>(
  {
    anchor: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceTimecodeConfigSchema)),
    start: s.optional(s.string()),
    timestampOffset: s.optional(s.string()),
    _keysMap: {
      anchor: "Anchor",
      source: "Source",
      start: "Start",
      timestampOffset: "TimestampOffset",
    },
  },
  { additionalProperties: s.json() },
);
