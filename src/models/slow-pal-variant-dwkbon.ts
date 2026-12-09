import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable
 * slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note
 * that enabling this setting will slightly reduce the duration of your video. Related settings: You
 * must also set Framerate to 25.
 */
export const SlowPalVariantDwkbon = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SlowPalVariantDwkbon =
  | (typeof SlowPalVariantDwkbon)[keyof typeof SlowPalVariantDwkbon]
  | (string & {});

export const slowPalVariantDwkbonSchema: EnumSchema<SlowPalVariantDwkbon> =
  s.enumOf<SlowPalVariantDwkbon>(SlowPalVariantDwkbon);
