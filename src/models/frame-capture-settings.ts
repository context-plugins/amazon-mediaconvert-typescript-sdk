import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameCaptureSettings = {
  /**
   * Frame capture will encode the first frame of the output stream, then one frame every
   * framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator =
   * 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame,
   * then 1 frame every 3s. Files will be named as filename.n.jpg where n is the 0-based sequence
   * number of each Capture.
   */
  framerateDenominator?: number;
  /**
   * Frame capture will encode the first frame of the output stream, then one frame every
   * framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator =
   * 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame,
   * then 1 frame every 3s. Files will be named as filename.NNNNNNN.jpg where N is the 0-based frame
   * sequence number zero padded to 7 decimal places.
   */
  framerateNumerator?: number;
  /** Maximum number of captures (encoded jpg output files). */
  maxCaptures?: number;
  /** JPEG Quality - a higher value equals higher quality. */
  quality?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameCaptureSettingsSchema: Schema<FrameCaptureSettings> = s.object<FrameCaptureSettings>(
  {
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    maxCaptures: s.optional(s.int()),
    quality: s.optional(s.int()),
    _keysMap: {
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      maxCaptures: "MaxCaptures",
      quality: "Quality",
    },
  },
  { additionalProperties: s.json() },
);
