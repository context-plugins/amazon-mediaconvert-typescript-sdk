import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insertionModeSchema, type InsertionMode } from "./insertion-mode.js";
import {
  motionImageInsertionFramerateSchema,
  type MotionImageInsertionFramerate,
} from "./motion-image-insertion-framerate.js";
import {
  motionImageInsertionOffsetSchema,
  type MotionImageInsertionOffset,
} from "./motion-image-insertion-offset.js";
import {
  playbackMotionImageInserterSchema,
  type PlaybackMotionImageInserter,
} from "./playback-motion-image-inserter.js";

export type MotionImageInserter = {
  framerate?: MotionImageInsertionFramerate;
  /**
   * Specify the .mov file or series of .png files that you want to overlay on your video. For .png
   * files, provide the file name of the first file in the series. Make sure that the names of the
   * .png files end with sequential numbers that specify the order that they are played in. For
   * example, overlay_000.png, overlay_001.png, overlay_002.png, and so on. The sequence must start
   * at zero, and each image file name must have the same number of digits. Pad your initial file
   * names with enough zeros to complete the sequence. For example, if the first image is
   * overlay_0.png, there can be only 10 images in t
   */
  input?: string;
  /**
   * Choose the type of motion graphic asset that you are providing for your overlay. You can choose
   * either a .mov file or a series of .png files.
   */
  insertionMode?: InsertionMode;
  offset?: MotionImageInsertionOffset;
  /** Specify whether your motion graphic overlay repeats on a loop or plays only once. */
  playback?: PlaybackMotionImageInserter;
  /**
   * Specify when the motion overlay begins. Use timecode format (HH:MM:SS:FF or HH:MM:SS;FF). Make
   * sure that the timecode you provide here takes into account how you have set up your timecode
   * configuration under both job settings and input settings. The simplest way to do that is to set
   * both to start at 0. If you need to set up your job to follow timecodes embedded in your source
   * that don't start at zero, make sure that you specify a start time that is after the first
   * embedded timecode. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/setting-up-timecode.html
   */
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionImageInserterSchema: Schema<MotionImageInserter> = s.object<MotionImageInserter>(
  {
    framerate: s.optional(s.lazy(() => motionImageInsertionFramerateSchema)),
    input: s.optional(s.string()),
    insertionMode: s.optional(s.lazy(() => insertionModeSchema)),
    offset: s.optional(s.lazy(() => motionImageInsertionOffsetSchema)),
    playback: s.optional(s.lazy(() => playbackMotionImageInserterSchema)),
    startTime: s.optional(s.string()),
    _keysMap: {
      framerate: "Framerate",
      input: "Input",
      insertionMode: "InsertionMode",
      offset: "Offset",
      playback: "Playback",
      startTime: "StartTime",
    },
  },
  { additionalProperties: s.json() },
);
