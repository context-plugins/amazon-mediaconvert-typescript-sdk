import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable
 * slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video
 * frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that
 * enabling this setting will slightly reduce the duration of your video. Required settings: You
 * must also set Framerate to 25.
 */
export const SlowPal = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SlowPal = (typeof SlowPal)[keyof typeof SlowPal] | (string & {});

export const slowPalSchema: EnumSchema<SlowPal> = s.enumOf<SlowPal>(SlowPal);
