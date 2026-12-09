import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MotionImageInsertionFramerate = {
  /**
   * The bottom of the fraction that expresses your overlay frame rate. For example, if your frame
   * rate is 24 fps, set this value to 1.
   */
  framerateDenominator?: number;
  /**
   * The top of the fraction that expresses your overlay frame rate. For example, if your frame rate
   * is 24 fps, set this value to 24.
   */
  framerateNumerator?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionImageInsertionFramerateSchema: Schema<MotionImageInsertionFramerate> =
  s.object<MotionImageInsertionFramerate>(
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
