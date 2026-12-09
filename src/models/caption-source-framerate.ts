import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptionSourceFramerate = {
  /**
   * Specify the denominator of the fraction that represents the frame rate for the setting Caption
   * source frame rate. Use this setting along with the setting Framerate numerator.
   */
  framerateDenominator?: number;
  /**
   * Specify the numerator of the fraction that represents the frame rate for the setting Caption
   * source frame rate. Use this setting along with the setting Framerate denominator.
   */
  framerateNumerator?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionSourceFramerateSchema: Schema<CaptionSourceFramerate> = s.object<CaptionSourceFramerate>(
  {
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    _keysMap: {
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
    },
  },
  { additionalProperties: s.json() },
);
