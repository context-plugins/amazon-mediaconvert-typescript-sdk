import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputVideoGenerator = {
  /**
   * Specify the number of audio channels to include in your video generator input. MediaConvert
   * creates these audio channels as silent audio within a single audio track. Enter an integer from
   * 1 to 32.
   */
  channels?: number;
  /**
   * Specify the duration, in milliseconds, for your video generator input. Enter an integer from 1
   * to 86400000.
   */
  duration?: number;
  /**
   * Specify the denominator of the fraction that represents the frame rate for your video generator
   * input. When you do, you must also specify a value for Frame rate numerator. MediaConvert uses a
   * default frame rate of 29.97 when you leave Frame rate numerator and Frame rate denominator
   * blank.
   */
  framerateDenominator?: number;
  /**
   * Specify the numerator of the fraction that represents the frame rate for your video generator
   * input. When you do, you must also specify a value for Frame rate denominator. MediaConvert uses
   * a default frame rate of 29.97 when you leave Frame rate numerator and Frame rate denominator
   * blank.
   */
  framerateNumerator?: number;
  /**
   * Specify the height, in pixels, for your video generator input. This is useful for positioning
   * when you include one or more video overlays for this input. To use the default resolution
   * 540x360: Leave both width and height blank. To specify a height: Enter an even integer from 32
   * to 8192. When you do, you must also specify a value for width.
   */
  height?: number;
  /**
   * Specify the HTTP, HTTPS, or Amazon S3 location of the image that you want to overlay on the
   * video. Use a PNG or TGA file.
   */
  imageInput?: string;
  /**
   * Specify the audio sample rate, in Hz, for the silent audio in your video generator input. Enter
   * an integer from 32000 to 48000.
   */
  sampleRate?: number;
  /**
   * Specify the width, in pixels, for your video generator input. This is useful for positioning
   * when you include one or more video overlays for this input. To use the default resolution
   * 540x360: Leave both width and height blank. To specify a width: Enter an even integer from 32
   * to 8192. When you do, you must also specify a value for height.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputVideoGeneratorSchema: Schema<InputVideoGenerator> = s.object<InputVideoGenerator>(
  {
    channels: s.optional(s.int()),
    duration: s.optional(s.int()),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    height: s.optional(s.int()),
    imageInput: s.optional(s.string()),
    sampleRate: s.optional(s.int()),
    width: s.optional(s.int()),
    _keysMap: {
      channels: "Channels",
      duration: "Duration",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      height: "Height",
      imageInput: "ImageInput",
      sampleRate: "SampleRate",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
