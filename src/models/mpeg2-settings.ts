import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationMpeg2SettingsSchema,
  type AdaptiveQuantizationMpeg2Settings,
} from "./adaptive-quantization-mpeg2-settings.js";
import { codecLevelMpeg2SettingsSchema, type CodecLevelMpeg2Settings } from "./codec-level-mpeg2-settings.js";
import {
  codecProfileMpeg2SettingsSchema,
  type CodecProfileMpeg2Settings,
} from "./codec-profile-mpeg2-settings.js";
import {
  dynamicSubGopMpeg2SettingsSchema,
  type DynamicSubGopMpeg2Settings,
} from "./dynamic-sub-gop-mpeg2-settings.js";
import {
  framerateControlVariantBgklstSchema,
  type FramerateControlVariantBgklst,
} from "./framerate-control-variant-bgklst.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import {
  gopSizeUnitsMpeg2SettingsSchema,
  type GopSizeUnitsMpeg2Settings,
} from "./gop-size-units-mpeg2-settings.js";
import { interlaceModeSchema, type InterlaceMode } from "./interlace-mode.js";
import { intraDcPrecisionSchema, type IntraDcPrecision } from "./intra-dc-precision.js";
import { parControlSchema, type ParControl } from "./par-control.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import {
  qualityTuningLevelMpeg2SettingsSchema,
  type QualityTuningLevelMpeg2Settings,
} from "./quality-tuning-level-mpeg2-settings.js";
import {
  rateControlModeMpeg2SettingsSchema,
  type RateControlModeMpeg2Settings,
} from "./rate-control-mode-mpeg2-settings.js";
import { scanTypeConversionModeSchema, type ScanTypeConversionMode } from "./scan-type-conversion-mode.js";
import {
  sceneChangeDetectMpeg2SettingsSchema,
  type SceneChangeDetectMpeg2Settings,
} from "./scene-change-detect-mpeg2-settings.js";
import { slowPalSchema, type SlowPal } from "./slow-pal.js";
import {
  spatialAdaptiveQuantizationSchema,
  type SpatialAdaptiveQuantization,
} from "./spatial-adaptive-quantization.js";
import { syntaxMpeg2SettingsSchema, type SyntaxMpeg2Settings } from "./syntax-mpeg2-settings.js";
import { telecineSoftSchema, type TelecineSoft } from "./telecine-soft.js";
import {
  temporalAdaptiveQuantizationVariantUrydpdSchema,
  type TemporalAdaptiveQuantizationVariantUrydpd,
} from "./temporal-adaptive-quantization-variant-urydpd.js";

export type Mpeg2Settings = {
  /**
   * Specify the strength of any adaptive quantization filters that you enable. The value that you
   * choose here applies to the following settings: Spatial adaptive quantization, and Temporal
   * adaptive quantization.
   */
  adaptiveQuantization?: AdaptiveQuantizationMpeg2Settings;
  /**
   * Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth
   * outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.
   */
  bitrate?: number;
  /** Use Level to set the MPEG-2 level for the video output. */
  codecLevel?: CodecLevelMpeg2Settings;
  /** Use Profile to set the MPEG-2 profile for the video output. */
  codecProfile?: CodecProfileMpeg2Settings;
  /**
   * Choose Adaptive to improve subjective video quality for high-motion content. This will cause
   * the service to use fewer B-frames (which infer information based on other frames) for
   * high-motion portions of the video and more B-frames for low-motion portions. The maximum number
   * of B-frames is limited by the value you provide for the setting B frames between reference
   * frames.
   */
  dynamicSubGop?: DynamicSubGopMpeg2Settings;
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
  /**
   * Specify the relative frequency of open to closed GOPs in this output. For example, if you want
   * to allow four open GOPs and then require a closed GOP, set this value to 5. When you create a
   * streaming output, we recommend that you keep the default value, 1, so that players starting
   * mid-stream receive an IDR frame as quickly as possible. Don't set this value to 0; that would
   * break output segmenting.
   */
  gopClosedCadence?: number;
  /**
   * Specify the interval between keyframes, in seconds or frames, for this output. Default: 12
   * Related settings: When you specify the GOP size in seconds, set GOP mode control to Specified,
   * seconds. The default value for GOP mode control is Frames.
   */
  gopSize?: number;
  /**
   * Specify the units for GOP size. If you don't specify a value here, by default the encoder
   * measures GOP size in frames.
   */
  gopSizeUnits?: GopSizeUnitsMpeg2Settings;
  /**
   * If your downstream systems have strict buffer requirements: Specify the minimum percentage of
   * the HRD buffer that's available at the end of each encoded video segment. For the best video
   * quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.
   */
  hrdBufferFinalFillPercentage?: number;
  /** Percentage of the buffer that should initially be filled (HRD buffer model). */
  hrdBufferInitialFillPercentage?: number;
  /** Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000. */
  hrdBufferSize?: number;
  /**
   * Choose the scan line type for the output. Keep the default value, Progressive to create a
   * progressive output, regardless of the scan type of your input. Use Top field first or Bottom
   * field first to create an output that's interlaced with the same field polarity throughout. Use
   * Follow, default top or Follow, default bottom to produce outputs with the same field polarity
   * as the source. For jobs that have multiple inputs, the output field polarity might change over
   * the course of the output. Follow behavior depends on the input scan type. If the source is
   * interlaced, the output will be interlaced
   */
  interlaceMode?: InterlaceMode;
  /**
   * Use Intra DC precision to set quantization precision for intra-block DC coefficients. If you
   * choose the value auto, the service will automatically select the precision based on the
   * per-frame compression ratio.
   */
  intraDcPrecision?: IntraDcPrecision;
  /** Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. */
  maxBitrate?: number;
  /**
   * Specify the minimum number of frames allowed between two IDR-frames in your output. This
   * includes frames created at the start of a GOP or a scene change. Use Min I-Interval to improve
   * video compression by varying GOP size when two IDR-frames would be created near each other. For
   * example, if a regular cadence-driven IDR-frame would fall within 5 frames of a scene-change
   * IDR-frame, and you set Min I-interval to 5, then the encoder would only write an IDR-frame for
   * the scene-change. In this way, one GOP is shortened or extended. If a cadence-driven IDR-frame
   * would be further than 5 frames from a
   */
  minIInterval?: number;
  /**
   * Specify the number of B-frames that MediaConvert puts between reference frames in this output.
   * Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert
   * defaults to 2.
   */
  numberBFramesBetweenReferenceFrames?: number;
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
   * Optionally choose one or more per frame metric reports to generate along with your output. You
   * can use these metrics to analyze your video output according to one or more commonly used image
   * quality metrics. You can specify per frame metrics for output groups or for individual outputs.
   * When you do, MediaConvert writes a CSV (Comma-Separated Values) file to your S3 output
   * destination, named after the output name and metric type. For example: videofile_PSNR.csv Jobs
   * that generate per frame metrics will take longer to complete, depending on the resolution and
   * complexity of your output. For exampl
   */
  perFrameMetrics?: PerFrameMetric[];
  /**
   * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for
   * output video quality. The default behavior is faster, lower quality, single-pass encoding.
   */
  qualityTuningLevel?: QualityTuningLevelMpeg2Settings;
  /** Use Rate control mode to specify whether the bitrate is variable (vbr) or constant (cbr). */
  rateControlMode?: RateControlModeMpeg2Settings;
  /**
   * Use this setting for interlaced outputs, when your output frame rate is half of your input
   * frame rate. In this situation, choose Optimized interlacing to create a better quality
   * interlaced output. In this case, each progressive frame from the input corresponds to an
   * interlaced field in the output. Keep the default value, Basic interlacing, for all other output
   * frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and
   * then interlaces the frames. When you choose Optimized interlacing and you set your output frame
   * rate to a value that isn't suitable for optimi
   */
  scanTypeConversionMode?: ScanTypeConversionMode;
  /**
   * Enable this setting to insert I-frames at scene changes that the service automatically detects.
   * This improves video quality and is enabled by default.
   */
  sceneChangeDetect?: SceneChangeDetectMpeg2Settings;
  /**
   * Optional. Specify the duration, in milliseconds, of the sliding window over which MediaConvert
   * enforces your Peak bitrate. When you specify a Peak bitrate but omit this value, MediaConvert
   * uses a default sliding window of 1000.
   */
  slidingWindowMs?: number;
  /**
   * Optional. Specify an instantaneous peak bitrate ceiling, in bits/second, that MediaConvert
   * enforces over the sliding window set by Peak bitrate window. For example, enter fifty megabits
   * per second as 50000000. Applies in the VBR and CBR rate control modes. When you specify a value
   * below Max bitrate, MediaConvert raises it to Max bitrate.
   */
  slidingWindowPeakBitrate?: number;
  /**
   * Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps).
   * Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the
   * video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note
   * that enabling this setting will slightly reduce the duration of your video. Required settings:
   * You must also set Framerate to 25.
   */
  slowPal?: SlowPal;
  /**
   * Ignore this setting unless you need to comply with a specification that requires a specific
   * value. If you don't have a specification requirement, we recommend that you adjust the softness
   * of your output by using a lower value for the setting Sharpness or by enabling a noise reducer
   * filter. The Softness setting specifies the quantization matrices that the encoder uses. Keep
   * the default value, 0, to use the AWS Elemental default matrices. Choose a value from 17 to 128
   * to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of
   * high-frequency data. The value 12
   */
  softness?: number;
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
  /**
   * Specify whether this output's video uses the D10 syntax. Keep the default value to not use the
   * syntax. Related settings: When you choose D10 for your MXF profile, you must also set this
   * value to D10.
   */
  syntax?: SyntaxMpeg2Settings;
  /**
   * When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your
   * output scan type is interlaced, you can optionally enable hard or soft telecine to create a
   * smoother picture. Hard telecine produces a 29.97i output. Soft telecine produces an output with
   * a 23.976 output that signals to the video player device to do the conversion during play back.
   * When you keep the default value, None, MediaConvert does a standard frame rate conversion to
   * 29.97 without doing anything with the field polarity to create a smoother picture.
   */
  telecine?: TelecineSoft;
  /**
   * Keep the default value, Enabled, to adjust quantization within each frame based on temporal
   * variation of content complexity. When you enable this feature, the encoder uses fewer bits on
   * areas of the frame that aren't moving and uses more bits on complex objects with sharp edges
   * that move a lot. For example, this feature improves the readability of text tickers on
   * newscasts and scoreboards on sports matches. Enabling this feature will almost always improve
   * your video quality. Note, though, that this feature doesn't take into account where the
   * viewer's attention is likely to be. If viewers are l
   */
  temporalAdaptiveQuantization?: TemporalAdaptiveQuantizationVariantUrydpd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mpeg2SettingsSchema: Schema<Mpeg2Settings> = s.object<Mpeg2Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationMpeg2SettingsSchema)),
    bitrate: s.optional(s.int()),
    codecLevel: s.optional(s.lazy(() => codecLevelMpeg2SettingsSchema)),
    codecProfile: s.optional(s.lazy(() => codecProfileMpeg2SettingsSchema)),
    dynamicSubGop: s.optional(s.lazy(() => dynamicSubGopMpeg2SettingsSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlVariantBgklstSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    gopClosedCadence: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    gopSizeUnits: s.optional(s.lazy(() => gopSizeUnitsMpeg2SettingsSchema)),
    hrdBufferFinalFillPercentage: s.optional(s.int()),
    hrdBufferInitialFillPercentage: s.optional(s.int()),
    hrdBufferSize: s.optional(s.int()),
    interlaceMode: s.optional(s.lazy(() => interlaceModeSchema)),
    intraDcPrecision: s.optional(s.lazy(() => intraDcPrecisionSchema)),
    maxBitrate: s.optional(s.int()),
    minIInterval: s.optional(s.int()),
    numberBFramesBetweenReferenceFrames: s.optional(s.int()),
    parControl: s.optional(s.lazy(() => parControlSchema)),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelMpeg2SettingsSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeMpeg2SettingsSchema)),
    scanTypeConversionMode: s.optional(s.lazy(() => scanTypeConversionModeSchema)),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectMpeg2SettingsSchema)),
    slidingWindowMs: s.optional(s.int()),
    slidingWindowPeakBitrate: s.optional(s.int()),
    slowPal: s.optional(s.lazy(() => slowPalSchema)),
    softness: s.optional(s.int()),
    spatialAdaptiveQuantization: s.optional(s.lazy(() => spatialAdaptiveQuantizationSchema)),
    syntax: s.optional(s.lazy(() => syntaxMpeg2SettingsSchema)),
    telecine: s.optional(s.lazy(() => telecineSoftSchema)),
    temporalAdaptiveQuantization: s.optional(s.lazy(() => temporalAdaptiveQuantizationVariantUrydpdSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      bitrate: "Bitrate",
      codecLevel: "CodecLevel",
      codecProfile: "CodecProfile",
      dynamicSubGop: "DynamicSubGop",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopClosedCadence: "GopClosedCadence",
      gopSize: "GopSize",
      gopSizeUnits: "GopSizeUnits",
      hrdBufferFinalFillPercentage: "HrdBufferFinalFillPercentage",
      hrdBufferInitialFillPercentage: "HrdBufferInitialFillPercentage",
      hrdBufferSize: "HrdBufferSize",
      interlaceMode: "InterlaceMode",
      intraDcPrecision: "IntraDcPrecision",
      maxBitrate: "MaxBitrate",
      minIInterval: "MinIInterval",
      numberBFramesBetweenReferenceFrames: "NumberBFramesBetweenReferenceFrames",
      parControl: "ParControl",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      perFrameMetrics: "PerFrameMetrics",
      qualityTuningLevel: "QualityTuningLevel",
      rateControlMode: "RateControlMode",
      scanTypeConversionMode: "ScanTypeConversionMode",
      sceneChangeDetect: "SceneChangeDetect",
      slidingWindowMs: "SlidingWindowMs",
      slidingWindowPeakBitrate: "SlidingWindowPeakBitrate",
      slowPal: "SlowPal",
      softness: "Softness",
      spatialAdaptiveQuantization: "SpatialAdaptiveQuantization",
      syntax: "Syntax",
      telecine: "Telecine",
      temporalAdaptiveQuantization: "TemporalAdaptiveQuantization",
    },
  },
  { additionalProperties: s.json() },
);
