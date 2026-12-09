import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioPropertiesSchema, type AudioProperties } from "./audio-properties.js";
import { codecTrackSchema, type CodecTrack } from "./codec-track.js";
import { dataPropertiesSchema, type DataProperties } from "./data-properties.js";
import { trackTypeSchema, type TrackType } from "./track-type.js";
import { videoPropertiesSchema, type VideoProperties } from "./video-properties.js";

export type Track = {
  audioProperties?: AudioProperties;
  /** The codec of the audio or video track, or caption format of the data track. */
  codec?: CodecTrack;
  dataProperties?: DataProperties;
  /** The duration of the track, in seconds. */
  duration?: number;
  /** The unique index number of the track, starting at 1. */
  index?: number;
  /** The type of track: video, audio, or data. */
  trackType?: TrackType;
  videoProperties?: VideoProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackSchema: Schema<Track> = s.object<Track>(
  {
    audioProperties: s.optional(s.lazy(() => audioPropertiesSchema)),
    codec: s.optional(s.lazy(() => codecTrackSchema)),
    dataProperties: s.optional(s.lazy(() => dataPropertiesSchema)),
    duration: s.optional(s.float64()),
    index: s.optional(s.int()),
    trackType: s.optional(s.lazy(() => trackTypeSchema)),
    videoProperties: s.optional(s.lazy(() => videoPropertiesSchema)),
    _keysMap: {
      audioProperties: "AudioProperties",
      codec: "Codec",
      dataProperties: "DataProperties",
      duration: "Duration",
      index: "Index",
      trackType: "TrackType",
      videoProperties: "VideoProperties",
    },
  },
  { additionalProperties: s.json() },
);
