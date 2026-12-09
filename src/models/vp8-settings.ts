import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  framerateControlVariantBgklstSchema,
  type FramerateControlVariantBgklst,
} from "./framerate-control-variant-bgklst.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { parControlSchema, type ParControl } from "./par-control.js";
import {
  qualityTuningLevelMultipasshqSchema,
  type QualityTuningLevelMultipasshq,
} from "./quality-tuning-level-multipasshq.js";
import {
  rateControlModeVp8SettingsSchema,
  type RateControlModeVp8Settings,
} from "./rate-control-mode-vp8-settings.js";

export type Vp8Settings = {
  /** Target bitrate in bits/second. For example, enter five megabits per second as 5000000. */
  bitrate?: number;
  /**
   * If you are using the console, use the Framerate setting to specify the frame rate for this
   * output. If you want to keep the same frame rate as the input video, choose Follow source. If
   * you want to do frame rate conversion, choose a frame rate from the dropdown list or choose
   * Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If
   * you choose Custom, specify your frame rate as a fraction.
   */
  framerateControl?: FramerateControlVariantBgklst;
  /**
   * Choose the method that you want MediaConvert to use when increasing or decreasing your video's
   * frame rate. For numerically simple conversions, such as 60 fps to 30 fps: We recommend that you
   * keep the default value, Drop duplicate. For numerically complex conversions, to avoid stutter:
   * Choose Interpolate. This results in a smooth picture, but might introduce undesirable video
   * artifacts. For complex frame rate conversions, especially if your source video has already been
   * converted from its original cadence: Choose FrameFormer to do motion-compensated interpolation.
   * FrameFormer uses the best conv
   */
  framerateConversionAlgorithm?: FramerateConversionAlgorithm;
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
  /** GOP Length (keyframe interval) in frames. Must be greater than zero. */
  gopSize?: number;
  /**
   * Optional. Size of buffer (HRD buffer model) in bits. For example, enter five megabits as
   * 5000000.
   */
  hrdBufferSize?: number;
  /**
   * Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the
   * maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The
   * default behavior uses twice the target bitrate as the maximum bitrate.
   */
  maxBitrate?: number;
  /**
   * Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The
   * default behavior, Follow source, uses the PAR from your input video for your output. To specify
   * a different PAR in the console, choose any value other than Follow source. When you choose
   * SPECIFIED for this setting, you must also specify values for the parNumerator and
   * parDenominator settings.
   */
  parControl?: ParControl;
  /**
   * Required when you set Pixel aspect ratio to SPECIFIED. On the console, this corresponds to any
   * value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is
   * different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV
   * NTSC widescreen, you would specify the ratio 40:33. In this example, the value for
   * parDenominator is 33.
   */
  parDenominator?: number;
  /**
   * Required when you set Pixel aspect ratio to SPECIFIED. On the console, this corresponds to any
   * value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is
   * different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV
   * NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator
   * is 40.
   */
  parNumerator?: number;
  /**
   * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for
   * output video quality. The default behavior is faster, lower quality, multi-pass encoding.
   */
  qualityTuningLevel?: QualityTuningLevelMultipasshq;
  /** With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode. */
  rateControlMode?: RateControlModeVp8Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vp8SettingsSchema: Schema<Vp8Settings> = s.object<Vp8Settings>(
  {
    bitrate: s.optional(s.int()),
    framerateControl: s.optional(s.lazy(() => framerateControlVariantBgklstSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    hrdBufferSize: s.optional(s.int()),
    maxBitrate: s.optional(s.int()),
    parControl: s.optional(s.lazy(() => parControlSchema)),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelMultipasshqSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeVp8SettingsSchema)),
    _keysMap: {
      bitrate: "Bitrate",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopSize: "GopSize",
      hrdBufferSize: "HrdBufferSize",
      maxBitrate: "MaxBitrate",
      parControl: "ParControl",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      qualityTuningLevel: "QualityTuningLevel",
      rateControlMode: "RateControlMode",
    },
  },
  { additionalProperties: s.json() },
);
