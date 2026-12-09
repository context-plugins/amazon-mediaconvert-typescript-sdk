import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this Timecode source setting, located under the input settings, to specify how the service
 * counts input video frames. This input frame count affects only the behavior of features that
 * apply to a single input at a time, such as input clipping and synchronizing some captions
 * formats. Choose Embedded to use the timecodes in your input video. Choose Start at zero to start
 * the first frame at zero. Choose Specified start to start the first frame at the timecode that you
 * specify in the setting Start timecode. If you don't specify a value for Timecode source, the
 * service will use Embedded by defau
 */
export const TimecodeSource = {
  Embedded: "EMBEDDED",
  Zerobased: "ZEROBASED",
  Specifiedstart: "SPECIFIEDSTART",
} as const;
export type TimecodeSource = (typeof TimecodeSource)[keyof typeof TimecodeSource] | (string & {});

export const timecodeSourceSchema: EnumSchema<TimecodeSource> = s.enumOf<TimecodeSource>(TimecodeSource);
