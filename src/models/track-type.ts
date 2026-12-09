import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of track: video, audio, or data. */
export const TrackType = {
  Video: "video",
  Audio: "audio",
  Data: "data",
} as const;
export type TrackType = (typeof TrackType)[keyof typeof TrackType] | (string & {});

export const trackTypeSchema: EnumSchema<TrackType> = s.enumOf<TrackType>(TrackType);
