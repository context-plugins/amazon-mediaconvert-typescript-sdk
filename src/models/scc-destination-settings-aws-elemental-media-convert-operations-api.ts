import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  framerateSccDestinationSettingsSchema,
  type FramerateSccDestinationSettings,
} from "./framerate-scc-destination-settings.js";

export type SccDestinationSettingsAwsElementalMediaConvertOperationsApi = {
  /**
   * Set Framerate to make sure that the captions and the video are synchronized in the output.
   * Specify a frame rate that matches the frame rate of the associated video. If the video frame
   * rate is 29.97, choose 29.97 dropframe only if the video has video_insertion=true and
   * drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe.
   */
  framerate?: FramerateSccDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sccDestinationSettingsAwsElementalMediaConvertOperationsApiSchema: Schema<SccDestinationSettingsAwsElementalMediaConvertOperationsApi> =
  s.object<SccDestinationSettingsAwsElementalMediaConvertOperationsApi>(
    {
      framerate: s.optional(s.lazy(() => framerateSccDestinationSettingsSchema)),
      _keysMap: {
        framerate: "Framerate",
      },
    },
    { additionalProperties: s.json() },
  );
