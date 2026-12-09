import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how the transcoder determines GOP size for this output. We recommend that you have the
 * transcoder automatically choose this value for you based on characteristics of your input video.
 * To enable this automatic behavior, choose Auto and and leave GOP size blank. By default, if you
 * don't specify GOP mode control, MediaConvert will use automatic behavior. If your output group
 * specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each
 * output in your output group. To explicitly specify the GOP length, choose Specified, frames or
 * Specified, seconds and then pr
 */
export const GopSizeUnits = {
  Frames: "FRAMES",
  Seconds: "SECONDS",
  Auto: "AUTO",
} as const;
export type GopSizeUnits = (typeof GopSizeUnits)[keyof typeof GopSizeUnits] | (string & {});

export const gopSizeUnitsSchema: EnumSchema<GopSizeUnits> = s.enumOf<GopSizeUnits>(GopSizeUnits);
