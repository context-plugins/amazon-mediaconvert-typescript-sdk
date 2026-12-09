import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether your video overlay repeats or plays only once. To repeat your video overlay on a
 * loop: Keep the default value, Repeat. Your overlay will repeat for the duration of the base input
 * video. To playback your video overlay only once: Choose Once. With either option, you can end
 * playback at a time that you specify by entering a value for End timecode.
 */
export const Playback = {
  Once: "ONCE",
  Repeat: "REPEAT",
} as const;
export type Playback = (typeof Playback)[keyof typeof Playback] | (string & {});

export const playbackSchema: EnumSchema<Playback> = s.enumOf<Playback>(Playback);
