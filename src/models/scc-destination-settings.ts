import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { framerateSchema, type Framerate } from "./framerate.js";

export type SccDestinationSettings = {
  /**
   * Set Framerate to make sure that the captions and the video are synchronized in the output.
   * Specify a frame rate that matches the frame rate of the associated video. If the video frame
   * rate is 29.97, choose 29.97 dropframe only if the video has video_insertion=true and
   * drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe.
   */
  framerate?: Framerate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sccDestinationSettingsSchema: Schema<SccDestinationSettings> = s.object<SccDestinationSettings>(
  {
    framerate: s.optional(s.lazy(() => framerateSchema)),
    _keysMap: {
      framerate: "Framerate",
    },
  },
  { additionalProperties: s.json() },
);
