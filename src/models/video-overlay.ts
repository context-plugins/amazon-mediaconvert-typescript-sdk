import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playbackSchema, type Playback } from "./playback.js";
import { videoOverlayCropSchema, type VideoOverlayCrop } from "./video-overlay-crop.js";
import { videoOverlayInputSchema, type VideoOverlayInput } from "./video-overlay-input.js";
import { videoOverlayPositionSchema, type VideoOverlayPosition } from "./video-overlay-position.js";
import { videoOverlayTransitionSchema, type VideoOverlayTransition } from "./video-overlay-transition.js";

export type VideoOverlay = {
  crop?: VideoOverlayCrop;
  /**
   * Enter the end timecode in the base input video for this overlay. Your overlay will be active
   * through this frame. To display your video overlay for the duration of the base input video:
   * Leave blank. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute,
   * SS isthe second, and FF is the frame number. When entering this value, take into account your
   * choice for the base input video's timecode source. For example, if you have embedded timecodes
   * that start at 01:00:00:00 and you want your overlay to end ten minutes into the video, enter
   * 01:10:00:00.
   */
  endTimecode?: string;
  initialPosition?: VideoOverlayPosition;
  input?: VideoOverlayInput;
  /**
   * Specify whether your video overlay repeats or plays only once. To repeat your video overlay on
   * a loop: Keep the default value, Repeat. Your overlay will repeat for the duration of the base
   * input video. To playback your video overlay only once: Choose Once. With either option, you can
   * end playback at a time that you specify by entering a value for End timecode.
   */
  playback?: Playback;
  /**
   * Enter the start timecode in the base input video for this overlay. Your overlay will be active
   * starting with this frame. To display your video overlay starting at the beginning of the base
   * input video: Leave blank. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM
   * is the minute, SS is the second, and FF is the frame number. When entering this value, take
   * into account your choice for the base input video's timecode source. For example, if you have
   * embedded timecodes that start at 01:00:00:00 and you want your overlay to begin five minutes
   * into the video, enter 01:05:00:00.
   */
  startTimecode?: string;
  /**
   * Specify one or more transitions for your video overlay. Use Transitions to reposition or resize
   * your overlay over time. To use the same position and size for the duration of your video
   * overlay: Leave blank. To specify a Transition: Enter a value for Start timecode, End Timecode,
   * X Position, Y Position, Width, or Height.
   */
  transitions?: VideoOverlayTransition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlaySchema: Schema<VideoOverlay> = s.object<VideoOverlay>(
  {
    crop: s.optional(s.lazy(() => videoOverlayCropSchema)),
    endTimecode: s.optional(s.string()),
    initialPosition: s.optional(s.lazy(() => videoOverlayPositionSchema)),
    input: s.optional(s.lazy(() => videoOverlayInputSchema)),
    playback: s.optional(s.lazy(() => playbackSchema)),
    startTimecode: s.optional(s.string()),
    transitions: s.optional(s.array(s.lazy(() => videoOverlayTransitionSchema))),
    _keysMap: {
      crop: "Crop",
      endTimecode: "EndTimecode",
      initialPosition: "InitialPosition",
      input: "Input",
      playback: "Playback",
      startTimecode: "StartTimecode",
      transitions: "Transitions",
    },
  },
  { additionalProperties: s.json() },
);
