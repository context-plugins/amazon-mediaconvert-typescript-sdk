import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Framerate to make sure that the captions and the video are synchronized in the output.
 * Specify a frame rate that matches the frame rate of the associated video. If the video frame rate
 * is 29.97, choose 29.97 dropframe only if the video has video_insertion=true and
 * drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe.
 */
export const Framerate = {
  Framerate2397: "FRAMERATE_23_97",
  Framerate24: "FRAMERATE_24",
  Framerate25: "FRAMERATE_25",
  Framerate2997Dropframe: "FRAMERATE_29_97_DROPFRAME",
  Framerate2997NonDropframe: "FRAMERATE_29_97_NON_DROPFRAME",
} as const;
export type Framerate = (typeof Framerate)[keyof typeof Framerate] | (string & {});

export const framerateSchema: EnumSchema<Framerate> = s.enumOf<Framerate>(Framerate);
