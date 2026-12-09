import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoOverlayInputClipping = {
  /**
   * Specify the timecode of the last frame to include in your video overlay's clip. Use the format
   * HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is
   * the frame number. When entering this value, take into account your choice for Timecode source.
   */
  endTimecode?: string;
  /**
   * Specify the timecode of the first frame to include in your video overlay's clip. Use the format
   * HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is
   * the frame number. When entering this value, take into account your choice for Timecode source.
   */
  startTimecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlayInputClippingSchema: Schema<VideoOverlayInputClipping> =
  s.object<VideoOverlayInputClipping>(
    {
      endTimecode: s.optional(s.string()),
      startTimecode: s.optional(s.string()),
      _keysMap: {
        endTimecode: "EndTimecode",
        startTimecode: "StartTimecode",
      },
    },
    { additionalProperties: s.json() },
  );
