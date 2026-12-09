import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adaptiveQuantizationSchema, type AdaptiveQuantization } from "./adaptive-quantization.js";
import { av1QvbrSettingsSchema, type Av1QvbrSettings } from "./av1-qvbr-settings.js";
import { bitDepthSchema, type BitDepth } from "./bit-depth.js";
import { filmGrainSynthesisSchema, type FilmGrainSynthesis } from "./film-grain-synthesis.js";
import { framerateControlSchema, type FramerateControl } from "./framerate-control.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import {
  rateControlModeAv1SettingsSchema,
  type RateControlModeAv1Settings,
} from "./rate-control-mode-av1-settings.js";
import { sceneChangeDetectSchema, type SceneChangeDetect } from "./scene-change-detect.js";
import {
  spatialAdaptiveQuantizationSchema,
  type SpatialAdaptiveQuantization,
} from "./spatial-adaptive-quantization.js";

export type Av1Settings = {
  /**
   * Specify the strength of any adaptive quantization filters that you enable. The value that you
   * choose here applies to Spatial adaptive quantization.
   */
  adaptiveQuantization?: AdaptiveQuantization;
  /** Specify the Bit depth. You can choose 8-bit or 10-bit. */
  bitDepth?: BitDepth;
  /** Specify the average bitrate in bits per second. Required when Rate control mode is CBR. */
  bitrate?: number;
  /**
   * Film grain synthesis replaces film grain present in your content with similar quality
   * synthesized AV1 film grain. We recommend that you choose Enabled to reduce the bandwidth of
   * your QVBR quality level 5, 6, 7, or 8 outputs. For QVBR quality level 9 or 10 outputs we
   * recommend that you keep the default value, Disabled. When you include Film grain synthesis, you
   * cannot include the Noise reducer preprocessor.
   */
  filmGrainSynthesis?: FilmGrainSynthesis;
  /**
   * Use the Framerate setting to specify the frame rate for this output. If you want to keep the
   * same frame rate as the input video, choose Follow source. If you want to do frame rate
   * conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown
   * in the dropdown list are decimal approximations of fractions. If you choose Custom, specify
   * your frame rate as a fraction.
   */
  framerateControl?: FramerateControl;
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
  /**
   * Specify the GOP length (keyframe interval) in frames. With AV1, MediaConvert doesn't support
   * GOP length in seconds. This value must be greater than zero and preferably equal to 1 +
   * ((numberBFrames + 1) * x), where x is an integer value.
   */
  gopSize?: number;
  /**
   * Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000.
   * Required when Rate control mode is QVBR.
   */
  maxBitrate?: number;
  /**
   * Specify from the number of B-frames, in the range of 0-15. For AV1 encoding, we recommend using
   * 7 or 15. Choose a larger number for a lower bitrate and smaller file size; choose a smaller
   * number for better video quality.
   */
  numberBFramesBetweenReferenceFrames?: number;
  /**
   * Optionally choose one or more per frame metric reports to generate along with your output. You
   * can use these metrics to analyze your video output according to one or more commonly used image
   * quality metrics. You can specify per frame metrics for output groups or for individual outputs.
   * When you do, MediaConvert writes a CSV (Comma-Separated Values) file to your S3 output
   * destination, named after the output name and metric type. For example: videofile_PSNR.csv Jobs
   * that generate per frame metrics will take longer to complete, depending on the resolution and
   * complexity of your output. For exampl
   */
  perFrameMetrics?: PerFrameMetric[];
  qvbrSettings?: Av1QvbrSettings;
  /**
   * 'With AV1 outputs, for rate control mode, MediaConvert supports quality-defined variable
   * bitrate (QVBR) and constant bitrate (CBR). You can''t use VBR.'
   */
  rateControlMode?: RateControlModeAv1Settings;
  /**
   * Optional. Use this setting to have the service insert I-frames at scene changes that it
   * automatically detects. For AV1, scene change detection is disabled by default. Choose Enabled
   * to insert I-frames at detected scene changes, which can improve video quality. If this output
   * uses QVBR, you can instead choose Transition detection for further video quality improvement.
   * For more information about QVBR, see
   * https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.
   */
  sceneChangeDetect?: SceneChangeDetect;
  /**
   * Specify the number of slices per picture. This value must be 1, 2, 4, 8, 16, or 32. For
   * progressive pictures, this value must be less than or equal to the number of macroblock rows.
   * For interlaced pictures, this value must be less than or equal to half the number of macroblock
   * rows.
   */
  slices?: number;
  /**
   * Optional. Specify the duration, in milliseconds, of the sliding window over which MediaConvert
   * enforces your Peak bitrate. When you specify a Peak bitrate but omit this value, MediaConvert
   * uses a default sliding window of 1000.
   */
  slidingWindowMs?: number;
  /**
   * Optional. Specify an instantaneous peak bitrate ceiling, in bits/second, that MediaConvert
   * enforces over the sliding window set by Peak bitrate window. For example, enter fifty megabits
   * per second as 50000000. Applies in the QVBR rate control mode. When you specify a value below
   * Max bitrate, MediaConvert raises it to Max bitrate.
   */
  slidingWindowPeakBitrate?: number;
  /**
   * Keep the default value, Enabled, to adjust quantization within each frame based on spatial
   * variation of content complexity. When you enable this feature, the encoder uses fewer bits on
   * areas that can sustain more distortion with no noticeable visual degradation and uses more bits
   * on areas where any small distortion will be noticeable. For example, complex textured blocks
   * are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling
   * this feature will almost always improve your video quality. Note, though, that this feature
   * doesn't take into account where the viewer
   */
  spatialAdaptiveQuantization?: SpatialAdaptiveQuantization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const av1SettingsSchema: Schema<Av1Settings> = s.object<Av1Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationSchema)),
    bitDepth: s.optional(s.lazy(() => bitDepthSchema)),
    bitrate: s.optional(s.int()),
    filmGrainSynthesis: s.optional(s.lazy(() => filmGrainSynthesisSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    maxBitrate: s.optional(s.int()),
    numberBFramesBetweenReferenceFrames: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    qvbrSettings: s.optional(s.lazy(() => av1QvbrSettingsSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeAv1SettingsSchema)),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectSchema)),
    slices: s.optional(s.int()),
    slidingWindowMs: s.optional(s.int()),
    slidingWindowPeakBitrate: s.optional(s.int()),
    spatialAdaptiveQuantization: s.optional(s.lazy(() => spatialAdaptiveQuantizationSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      bitDepth: "BitDepth",
      bitrate: "Bitrate",
      filmGrainSynthesis: "FilmGrainSynthesis",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopSize: "GopSize",
      maxBitrate: "MaxBitrate",
      numberBFramesBetweenReferenceFrames: "NumberBFramesBetweenReferenceFrames",
      perFrameMetrics: "PerFrameMetrics",
      qvbrSettings: "QvbrSettings",
      rateControlMode: "RateControlMode",
      sceneChangeDetect: "SceneChangeDetect",
      slices: "Slices",
      slidingWindowMs: "SlidingWindowMs",
      slidingWindowPeakBitrate: "SlidingWindowPeakBitrate",
      spatialAdaptiveQuantization: "SpatialAdaptiveQuantization",
    },
  },
  { additionalProperties: s.json() },
);
