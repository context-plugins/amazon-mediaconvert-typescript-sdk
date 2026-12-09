import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify whether your motion graphic overlay repeats on a loop or plays only once. */
export const PlaybackMotionImageInserter = {
  Once: "ONCE",
  Repeat: "REPEAT",
} as const;
export type PlaybackMotionImageInserter =
  | (typeof PlaybackMotionImageInserter)[keyof typeof PlaybackMotionImageInserter]
  | (string & {});

export const playbackMotionImageInserterSchema: EnumSchema<PlaybackMotionImageInserter> =
  s.enumOf<PlaybackMotionImageInserter>(PlaybackMotionImageInserter);
