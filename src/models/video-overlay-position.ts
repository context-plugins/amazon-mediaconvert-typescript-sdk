import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type VideoOverlayPosition = {
  /**
   * To scale your video overlay to the same height as the base input video: Leave blank. To scale
   * the height of your video overlay to a different height: Enter an integer representing the Unit
   * type that you choose, either Pixels or Percentage. For example, when you enter 360 and choose
   * Pixels, your video overlay will be rendered with a height of 360. When you enter 50, choose
   * Percentage, and your overlay's source has a height of 1080, your video overlay will be rendered
   * with a height of 540. To scale your overlay to a specific height while automatically
   * maintaining its original aspect ratio, enter
   */
  height?: number;
  /**
   * Use Opacity to specify how much of the underlying video shows through the overlay video. 0 is
   * transparent and 100 is fully opaque. Default is 100.
   */
  opacity?: number;
  /**
   * Specify the Unit type to use when you enter a value for X position, Y position, Width, or
   * Height. You can choose Pixels or Percentage. Leave blank to use the default value, Pixels.
   */
  unit?: Unit;
  /**
   * To scale your video overlay to the same width as the base input video: Leave blank. To scale
   * the width of your video overlay to a different width: Enter an integer representing the Unit
   * type that you choose, either Pixels or Percentage. For example, when you enter 640 and choose
   * Pixels, your video overlay will scale to a height of 640 pixels. When you enter 50, choose
   * Percentage, and your overlay's source has a width of 1920, your video overlay will scale to a
   * width of 960. To scale your overlay to a specific width while automatically maintaining its
   * original aspect ratio, enter a value for Wi
   */
  width?: number;
  /**
   * To position the left edge of your video overlay along the left edge of the base input video's
   * frame: Keep blank, or enter 0. To position the left edge of your video overlay to the right,
   * relative to the left edge of the base input video's frame: Enter an integer representing the
   * Unit type that you choose, either Pixels or Percentage. For example, when you enter 10 and
   * choose Pixels, your video overlay will be positioned 10 pixels from the left edge of the base
   * input video's frame. When you enter 10, choose Percentage, and your base input video is
   * 1920x1080, your video overlay will be positione
   */
  xPosition?: number;
  /**
   * To position the top edge of your video overlay along the top edge of the base input video's
   * frame: Keep blank, or enter 0. To position the top edge of your video overlay down, relative to
   * the top edge of the base input video's frame: Enter an integer representing the Unit type that
   * you choose, either Pixels or Percentage. For example, when you enter 10 and choose Pixels, your
   * video overlay will be positioned 10 pixels from the top edge of the base input video's frame.
   * When you enter 10, choose Percentage, and your underlying video is 1920x1080, your video
   * overlay will be positioned 108 pixels
   */
  yPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlayPositionSchema: Schema<VideoOverlayPosition> = s.object<VideoOverlayPosition>(
  {
    height: s.optional(s.int()),
    opacity: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitSchema)),
    width: s.optional(s.int()),
    xPosition: s.optional(s.int()),
    yPosition: s.optional(s.int()),
    _keysMap: {
      height: "Height",
      opacity: "Opacity",
      unit: "Unit",
      width: "Width",
      xPosition: "XPosition",
      yPosition: "YPosition",
    },
  },
  { additionalProperties: s.json() },
);
