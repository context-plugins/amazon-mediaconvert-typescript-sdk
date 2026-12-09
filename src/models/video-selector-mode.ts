import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * AUTO will select the highest bitrate input in the video selector source. REMUX_ALL will
 * passthrough all the selected streams in the video selector source. When selecting streams from
 * multiple renditions (i.e. using Stream video selector type): REMUX_ALL will only remux all
 * streams selected, and AUTO will use the highest bitrate video stream among the selected streams
 * as source.
 */
export const VideoSelectorMode = {
  Auto: "AUTO",
  RemuxAll: "REMUX_ALL",
} as const;
export type VideoSelectorMode = (typeof VideoSelectorMode)[keyof typeof VideoSelectorMode] | (string & {});

export const videoSelectorModeSchema: EnumSchema<VideoSelectorMode> =
  s.enumOf<VideoSelectorMode>(VideoSelectorMode);
