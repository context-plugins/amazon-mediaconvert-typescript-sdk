import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrackMapping = {
  /** The index numbers of the audio tracks in your media file. */
  audioTrackIndexes?: number[];
  /** The index numbers of the data tracks in your media file. */
  dataTrackIndexes?: number[];
  /** The index numbers of the video tracks in your media file. */
  videoTrackIndexes?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackMappingSchema: Schema<TrackMapping> = s.object<TrackMapping>(
  {
    audioTrackIndexes: s.optional(s.array(s.int())),
    dataTrackIndexes: s.optional(s.array(s.int())),
    videoTrackIndexes: s.optional(s.array(s.int())),
    _keysMap: {
      audioTrackIndexes: "AudioTrackIndexes",
      dataTrackIndexes: "DataTrackIndexes",
      videoTrackIndexes: "VideoTrackIndexes",
    },
  },
  { additionalProperties: s.json() },
);
