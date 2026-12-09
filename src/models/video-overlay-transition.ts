import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoOverlayPositionSchema, type VideoOverlayPosition } from "./video-overlay-position.js";

export type VideoOverlayTransition = {
  endPosition?: VideoOverlayPosition;
  /**
   * Specify the timecode for when this transition ends. Use the format HH:MM:SS:FF or HH:MM:SS;FF,
   * where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When
   * entering this value, take into account your choice for Timecode source.
   */
  endTimecode?: string;
  /**
   * Specify the timecode for when this transition begins. Use the format HH:MM:SS:FF or
   * HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame
   * number. When entering this value, take into account your choice for Timecode source.
   */
  startTimecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlayTransitionSchema: Schema<VideoOverlayTransition> = s.object<VideoOverlayTransition>(
  {
    endPosition: s.optional(s.lazy(() => videoOverlayPositionSchema)),
    endTimecode: s.optional(s.string()),
    startTimecode: s.optional(s.string()),
    _keysMap: {
      endPosition: "EndPosition",
      endTimecode: "EndTimecode",
      startTimecode: "StartTimecode",
    },
  },
  { additionalProperties: s.json() },
);
