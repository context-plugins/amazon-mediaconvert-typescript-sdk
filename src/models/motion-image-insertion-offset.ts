import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MotionImageInsertionOffset = {
  /** Set the distance, in pixels, between the overlay and the left edge of the video frame. */
  imageX?: number;
  /** Set the distance, in pixels, between the overlay and the top edge of the video frame. */
  imageY?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionImageInsertionOffsetSchema: Schema<MotionImageInsertionOffset> =
  s.object<MotionImageInsertionOffset>(
    {
      imageX: s.optional(s.int()),
      imageY: s.optional(s.int()),
      _keysMap: {
        imageX: "ImageX",
        imageY: "ImageY",
      },
    },
    { additionalProperties: s.json() },
  );
