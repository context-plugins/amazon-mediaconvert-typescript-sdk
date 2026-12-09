import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rectangle = {
  /** Height of rectangle in pixels. Specify only even numbers. */
  height?: number;
  /** Width of rectangle in pixels. Specify only even numbers. */
  width?: number;
  /**
   * The distance, in pixels, between the rectangle and the left edge of the video frame. Specify
   * only even numbers.
   */
  x?: number;
  /**
   * The distance, in pixels, between the rectangle and the top edge of the video frame. Specify
   * only even numbers.
   */
  y?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rectangleSchema: Schema<Rectangle> = s.object<Rectangle>(
  {
    height: s.optional(s.int()),
    width: s.optional(s.int()),
    x: s.optional(s.int()),
    y: s.optional(s.int()),
    _keysMap: {
      height: "Height",
      width: "Width",
      x: "X",
      y: "Y",
    },
  },
  { additionalProperties: s.json() },
);
