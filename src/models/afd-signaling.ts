import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. When you have AFD signaling set up in your output video stream, use this setting to
 * choose whether to also include it in the MXF wrapper. Choose Don't copy to exclude AFD signaling
 * from the MXF wrapper. Choose Copy from video stream to copy the AFD values from the video stream
 * for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain
 * in the video stream. Related settings: To set up your output to include or exclude AFD values,
 * see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's
 * video encoding settings.
 */
export const AfdSignaling = {
  NoCopy: "NO_COPY",
  CopyFromVideo: "COPY_FROM_VIDEO",
} as const;
export type AfdSignaling = (typeof AfdSignaling)[keyof typeof AfdSignaling] | (string & {});

export const afdSignalingSchema: EnumSchema<AfdSignaling> = s.enumOf<AfdSignaling>(AfdSignaling);
