import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsertableImage = {
  /**
   * Specify the time, in milliseconds, for the image to remain on the output video. This duration
   * includes fade-in time but not fade-out time.
   */
  duration?: number;
  /**
   * Specify the length of time, in milliseconds, between the Start time that you specify for the
   * image insertion and the time that the image appears at full opacity. Full opacity is the level
   * that you specify for the opacity setting. If you don't specify a value for Fade-in, the image
   * will appear abruptly at the overlay start time.
   */
  fadeIn?: number;
  /**
   * Specify the length of time, in milliseconds, between the end of the time that you have
   * specified for the image overlay Duration and when the overlaid image has faded to total
   * transparency. If you don't specify a value for Fade-out, the image will disappear abruptly at
   * the end of the inserted image duration.
   */
  fadeOut?: number;
  /**
   * Specify the height of the inserted image in pixels. If you specify a value that's larger than
   * the video resolution height, the service will crop your overlaid image to fit. To use the
   * native height of the image, keep this setting blank.
   */
  height?: number;
  /**
   * Specify the HTTP, HTTPS, or Amazon S3 location of the image that you want to overlay on the
   * video. Use a PNG or TGA file.
   */
  imageInserterInput?: string;
  /**
   * Specify the distance, in pixels, between the inserted image and the left edge of the video
   * frame. Required for any image overlay that you specify.
   */
  imageX?: number;
  /**
   * Specify the distance, in pixels, between the overlaid image and the top edge of the video
   * frame. Required for any image overlay that you specify.
   */
  imageY?: number;
  /**
   * Specify how overlapping inserted images appear. Images with higher values for Layer appear on
   * top of images with lower values for Layer.
   */
  layer?: number;
  /**
   * Use Opacity to specify how much of the underlying video shows through the inserted image. 0 is
   * transparent and 100 is fully opaque. Default is 50.
   */
  opacity?: number;
  /**
   * Specify the timecode of the frame that you want the overlay to first appear on. This must be in
   * timecode (HH:MM:SS:FF or HH:MM:SS;FF) format. Remember to take into account your timecode
   * source settings.
   */
  startTime?: string;
  /**
   * Specify the width of the inserted image in pixels. If you specify a value that's larger than
   * the video resolution width, the service will crop your overlaid image to fit. To use the native
   * width of the image, keep this setting blank.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insertableImageSchema: Schema<InsertableImage> = s.object<InsertableImage>(
  {
    duration: s.optional(s.int()),
    fadeIn: s.optional(s.int()),
    fadeOut: s.optional(s.int()),
    height: s.optional(s.int()),
    imageInserterInput: s.optional(s.string()),
    imageX: s.optional(s.int()),
    imageY: s.optional(s.int()),
    layer: s.optional(s.int()),
    opacity: s.optional(s.int()),
    startTime: s.optional(s.string()),
    width: s.optional(s.int()),
    _keysMap: {
      duration: "Duration",
      fadeIn: "FadeIn",
      fadeOut: "FadeOut",
      height: "Height",
      imageInserterInput: "ImageInserterInput",
      imageX: "ImageX",
      imageY: "ImageY",
      layer: "Layer",
      opacity: "Opacity",
      startTime: "StartTime",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
