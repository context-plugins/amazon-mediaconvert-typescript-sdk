import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the
 * input frame rate is identical to the output frame rate. To include timecodes in this output, set
 * Timecode insertion to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED.
 * When the service inserts timecodes in an output, by default, it uses any embedded timecodes from
 * the input. If none are present, the service will set the timecode for the first output frame to
 * zero. To change this default behavior, adjust the settings under Timecode configuration. In the
 * console, these sett
 */
export const TimecodeInsertion = {
  Disabled: "DISABLED",
  PicTimingSei: "PIC_TIMING_SEI",
} as const;
export type TimecodeInsertion = (typeof TimecodeInsertion)[keyof typeof TimecodeInsertion] | (string & {});

export const timecodeInsertionSchema: EnumSchema<TimecodeInsertion> =
  s.enumOf<TimecodeInsertion>(TimecodeInsertion);
