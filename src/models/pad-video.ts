import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting if your input has video and audio durations that don't align, and your output or
 * player has strict alignment requirements. Examples: Input audio track has a delayed start. Input
 * video track ends before audio ends. When you set Pad video to Black, MediaConvert generates black
 * video frames so that output video and audio durations match. Black video frames are added at the
 * beginning or end, depending on your input. To keep the default behavior and not generate black
 * video, set Pad video to Disabled or leave blank.
 */
export const PadVideo = {
  Disabled: "DISABLED",
  Black: "BLACK",
} as const;
export type PadVideo = (typeof PadVideo)[keyof typeof PadVideo] | (string & {});

export const padVideoSchema: EnumSchema<PadVideo> = s.enumOf<PadVideo>(PadVideo);
