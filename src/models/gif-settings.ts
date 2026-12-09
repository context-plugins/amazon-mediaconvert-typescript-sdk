import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  framerateControlGifSettingsSchema,
  type FramerateControlGifSettings,
} from "./framerate-control-gif-settings.js";
import {
  framerateConversionAlgorithmGifSettingsSchema,
  type FramerateConversionAlgorithmGifSettings,
} from "./framerate-conversion-algorithm-gif-settings.js";

export type GifSettings = {
  /**
   * If you are using the console, use the Framerate setting to specify the frame rate for this
   * output. If you want to keep the same frame rate as the input video, choose Follow source. If
   * you want to do frame rate conversion, choose a frame rate from the dropdown list or choose
   * Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If
   * you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding
   * job specification as a JSON file without the console, use FramerateControl to specify which
   * value the service uses for the frame rate fo
   */
  framerateControl?: FramerateControlGifSettings;
  /**
   * Optional. Specify how the transcoder performs framerate conversion. The default behavior is to
   * use Drop duplicate (DUPLICATE_DROP) conversion. When you choose Interpolate (INTERPOLATE)
   * instead, the conversion produces smoother motion.
   */
  framerateConversionAlgorithm?: FramerateConversionAlgorithmGifSettings;
  /**
   * When you use the API for transcode jobs that use frame rate conversion, specify the frame rate
   * as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the
   * denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator.
   * When you use the console for transcode jobs that use frame rate conversion, provide the value
   * as a decimal number for Framerate. In this example, specify 23.976.
   */
  framerateDenominator?: number;
  /**
   * When you use the API for transcode jobs that use frame rate conversion, specify the frame rate
   * as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the
   * numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator.
   * When you use the console for transcode jobs that use frame rate conversion, provide the value
   * as a decimal number for Framerate. In this example, specify 23.976.
   */
  framerateNumerator?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gifSettingsSchema: Schema<GifSettings> = s.object<GifSettings>(
  {
    framerateControl: s.optional(s.lazy(() => framerateControlGifSettingsSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmGifSettingsSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    _keysMap: {
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
    },
  },
  { additionalProperties: s.json() },
);
