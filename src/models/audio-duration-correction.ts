import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Apply audio timing corrections to help synchronize audio and video in your output. To apply
 * timing corrections, your input must meet the following requirements: * Container: MP4, or MOV,
 * with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio
 * timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for
 * most inputs. MediaConvert analyzes the audio timing in your input and determines which correction
 * setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount
 * to align the audio track
 */
export const AudioDurationCorrection = {
  Disabled: "DISABLED",
  Auto: "AUTO",
  Track: "TRACK",
  Frame: "FRAME",
  Force: "FORCE",
} as const;
export type AudioDurationCorrection =
  | (typeof AudioDurationCorrection)[keyof typeof AudioDurationCorrection]
  | (string & {});

export const audioDurationCorrectionSchema: EnumSchema<AudioDurationCorrection> =
  s.enumOf<AudioDurationCorrection>(AudioDurationCorrection);
