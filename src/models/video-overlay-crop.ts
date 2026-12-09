import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type VideoOverlayCrop = {
  /**
   * Specify the height of the video overlay cropping rectangle. To use the same height as your
   * overlay input video: Keep blank, or enter 0. To specify a different height for the cropping
   * rectangle: Enter an integer representing the Unit type that you choose, either Pixels or
   * Percentage. For example, when you enter 100 and choose Pixels, the cropping rectangle will be
   * 100 pixels high. When you enter 10, choose Percentage, and your overlay input video is
   * 1920x1080, the cropping rectangle will be 108 pixels high.
   */
  height?: number;
  /**
   * Specify the Unit type to use when you enter a value for X position, Y position, Width, or
   * Height. You can choose Pixels or Percentage. Leave blank to use the default value, Pixels.
   */
  unit?: Unit;
  /**
   * Specify the width of the video overlay cropping rectangle. To use the same width as your
   * overlay input video: Keep blank, or enter 0. To specify a different width for the cropping
   * rectangle: Enter an integer representing the Unit type that you choose, either Pixels or
   * Percentage. For example, when you enter 100 and choose Pixels, the cropping rectangle will be
   * 100 pixels wide. When you enter 10, choose Percentage, and your overlay input video is
   * 1920x1080, the cropping rectangle will be 192 pixels wide.
   */
  width?: number;
  /**
   * Specify the distance between the cropping rectangle and the left edge of your overlay video's
   * frame. To position the cropping rectangle along the left edge: Keep blank, or enter 0. To
   * position the cropping rectangle to the right, relative to the left edge of your overlay video's
   * frame: Enter an integer representing the Unit type that you choose, either Pixels or
   * Percentage. For example, when you enter 10 and choose Pixels, the cropping rectangle will be
   * positioned 10 pixels from the left edge of the overlay video's frame. When you enter 10, choose
   * Percentage, and your overlay input video is 19
   */
  x?: number;
  /**
   * Specify the distance between the cropping rectangle and the top edge of your overlay video's
   * frame. To position the cropping rectangle along the top edge: Keep blank, or enter 0. To
   * position the cropping rectangle down, relative to the top edge of your overlay video's frame:
   * Enter an integer representing the Unit type that you choose, either Pixels or Percentage. For
   * example, when you enter 10 and choose Pixels, the cropping rectangle will be positioned 10
   * pixels from the top edge of the overlay video's frame. When you enter 10, choose Percentage,
   * and your overlay input video is 1920x1080, the
   */
  y?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlayCropSchema: Schema<VideoOverlayCrop> = s.object<VideoOverlayCrop>(
  {
    height: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitSchema)),
    width: s.optional(s.int()),
    x: s.optional(s.int()),
    y: s.optional(s.int()),
    _keysMap: {
      height: "Height",
      unit: "Unit",
      width: "Width",
      x: "X",
      y: "Y",
    },
  },
  { additionalProperties: s.json() },
);
