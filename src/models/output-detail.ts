import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoDetailSchema, type VideoDetail } from "./video-detail.js";

export type OutputDetail = {
  /** Duration in milliseconds */
  durationInMs?: number;
  videoDetails?: VideoDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDetailSchema: Schema<OutputDetail> = s.object<OutputDetail>(
  {
    durationInMs: s.optional(s.int()),
    videoDetails: s.optional(s.lazy(() => videoDetailSchema)),
    _keysMap: {
      durationInMs: "DurationInMs",
      videoDetails: "VideoDetails",
    },
  },
  { additionalProperties: s.json() },
);
