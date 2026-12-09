import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationH264SettingsSchema,
  type AdaptiveQuantizationH264Settings,
} from "./adaptive-quantization-h264-settings.js";
import {
  bandwidthReductionFilterSchema,
  type BandwidthReductionFilter,
} from "./bandwidth-reduction-filter.js";
import { codecLevelSchema, type CodecLevel } from "./codec-level.js";
import {
  codecProfileH264SettingsSchema,
  type CodecProfileH264Settings,
} from "./codec-profile-h264-settings.js";
import { dynamicSubGopSchema, type DynamicSubGop } from "./dynamic-sub-gop.js";
import { endOfStreamMarkersSchema, type EndOfStreamMarkers } from "./end-of-stream-markers.js";
import { entropyEncodingSchema, type EntropyEncoding } from "./entropy-encoding.js";
import {
  explicitWeightedPredictionSchema,
  type ExplicitWeightedPrediction,
} from "./explicit-weighted-prediction.js";
import { fieldEncodingSchema, type FieldEncoding } from "./field-encoding.js";
import {
  flickerAdaptiveQuantizationSchema,
  type FlickerAdaptiveQuantization,
} from "./flicker-adaptive-quantization.js";
import {
  framerateControlVariantBgklstSchema,
  type FramerateControlVariantBgklst,
} from "./framerate-control-variant-bgklst.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { gopBReferenceSchema, type GopBReference } from "./gop-breference.js";
import { gopSizeUnitsSchema, type GopSizeUnits } from "./gop-size-units.js";
import { h264QvbrSettingsSchema, type H264QvbrSettings } from "./h264-qvbr-settings.js";
import { interlaceModeSchema, type InterlaceMode } from "./interlace-mode.js";
import { parControlSchema, type ParControl } from "./par-control.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import {
  qualityTuningLevelH264SettingsSchema,
  type QualityTuningLevelH264Settings,
} from "./quality-tuning-level-h264-settings.js";
import { rateControlModeQvbrSchema, type RateControlModeQvbr } from "./rate-control-mode-qvbr.js";
import { repeatPpsSchema, type RepeatPps } from "./repeat-pps.js";
import { saliencyAwareEncodingSchema, type SaliencyAwareEncoding } from "./saliency-aware-encoding.js";
import { scanTypeConversionModeSchema, type ScanTypeConversionMode } from "./scan-type-conversion-mode.js";
import {
  sceneChangeDetectVariantLdgkdkSchema,
  type SceneChangeDetectVariantLdgkdk,
} from "./scene-change-detect-variant-ldgkdk.js";
import { slowPalSchema, type SlowPal } from "./slow-pal.js";
import {
  spatialAdaptiveQuantizationH264SettingsSchema,
  type SpatialAdaptiveQuantizationH264Settings,
} from "./spatial-adaptive-quantization-h264-settings.js";
import { syntaxSchema, type Syntax } from "./syntax.js";
import { telecineSoftSchema, type TelecineSoft } from "./telecine-soft.js";
import {
  temporalAdaptiveQuantizationSchema,
  type TemporalAdaptiveQuantization,
} from "./temporal-adaptive-quantization.js";
import { unregisteredSeiTimecodeSchema, type UnregisteredSeiTimecode } from "./unregistered-sei-timecode.js";
import { writeMp4PackagingTypeSchema, type WriteMp4PackagingType } from "./write-mp4-packaging-type.js";

export type H264Settings = {
  /**
   * Keep the default value, Auto, for this setting to have MediaConvert automatically apply the
   * best types of quantization for your video content. When you want to apply your quantization
   * settings manually, you must set H264AdaptiveQuantization to a value other than Auto. Use this
   * setting to specify the strength of any adaptive quantization filters that you enable. If you
   * don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive
   * quantization to Off. Related settings: The value that you choose here applies to the following
   * settings: H264FlickerAdaptiveQuantization, H26
   */
  adaptiveQuantization?: AdaptiveQuantizationH264Settings;
  bandwidthReductionFilter?: BandwidthReductionFilter;
  /**
   * Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth
   * outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.
   */
  bitrate?: number;
  /**
   * Specify an H.264 level that is consistent with your output video settings. If you aren't sure
   * what level to specify, choose Auto.
   */
  codecLevel?: CodecLevel;
  /** H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License. */
  codecProfile?: CodecProfileH264Settings;
  /**
   * Specify whether to allow the number of B-frames in your output GOP structure to vary or not
   * depending on your input video content. To improve the subjective video quality of your output
   * that has high-motion content: Leave blank or keep the default value Adaptive. MediaConvert will
   * use fewer B-frames for high-motion video content than low-motion content. The maximum number of
   * B- frames is limited by the value that you choose for B-frames between reference frames. To use
   * the same number B-frames for all types of content: Choose Static.
   */
  dynamicSubGop?: DynamicSubGop;
  /**
   * Optionally include or suppress markers at the end of your output that signal the end of the
   * video stream. To include end of stream markers: Leave blank or keep the default value, Include.
   * To not include end of stream markers: Choose Suppress. This is useful when your output will be
   * inserted into another stream.
   */
  endOfStreamMarkers?: EndOfStreamMarkers;
  /** Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC. */
  entropyEncoding?: EntropyEncoding;
  /**
   * Enable or disable explicit weighted prediction for the H.264 encoder. Weighted prediction
   * improves compression efficiency for content with fading or brightness changes between frames.
   */
  explicitWeightedPrediction?: ExplicitWeightedPrediction;
  /**
   * The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have
   * MediaConvert use PAFF encoding for interlaced outputs. Choose Force field to disable PAFF
   * encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have
   * MediaConvert use MBAFF encoding for interlaced outputs.
   */
  fieldEncoding?: FieldEncoding;
  /**
   * Only use this setting when you change the default value, AUTO, for the setting
   * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and
   * all other adaptive quantization from your JSON job specification, MediaConvert automatically
   * applies the best types of quantization for your video content. When you set
   * H264AdaptiveQuantization to a value other than AUTO, the default value for
   * H264FlickerAdaptiveQuantization is Disabled. Change this value to Enabled to reduce I-frame
   * pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by c
   */
  flickerAdaptiveQuantization?: FlickerAdaptiveQuantization;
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
   * Specify whether to allow B-frames to be referenced by other frame types. To use reference
   * B-frames when your GOP structure has 1 or more B-frames: Leave blank or keep the default value
   * Enabled. We recommend that you choose Enabled to help improve the video quality of your output
   * relative to its bitrate. To not use reference B-frames: Choose Disabled.
   */
  gopBReference?: GopBReference;
  /**
   * Specify the relative frequency of open to closed GOPs in this output. For example, if you want
   * to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that
   * you have the transcoder automatically choose this value for you based on characteristics of
   * your input video. In the console, do this by keeping the default empty value. If you do
   * explicitly specify a value, for segmented outputs, don't set this value to 0.
   */
  gopClosedCadence?: number;
  /**
   * Use this setting only when you set GOP mode control to Specified, frames or Specified, seconds.
   * Specify the GOP length using a whole number of frames or a decimal value of seconds.
   * MediaConvert will interpret this value as frames or seconds depending on the value you choose
   * for GOP mode control. If you want to allow MediaConvert to automatically determine GOP size,
   * leave GOP size blank and set GOP mode control to Auto. If your output group specifies HLS,
   * DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your
   * output group.
   */
  gopSize?: number;
  /**
   * Specify how the transcoder determines GOP size for this output. We recommend that you have the
   * transcoder automatically choose this value for you based on characteristics of your input
   * video. To enable this automatic behavior, choose Auto and and leave GOP size blank. By default,
   * if you don't specify GOP mode control, MediaConvert will use automatic behavior. If your output
   * group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in
   * each output in your output group. To explicitly specify the GOP length, choose Specified,
   * frames or Specified, seconds and then pr
   */
  gopSizeUnits?: GopSizeUnits;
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
   * Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000.
   * Required when Rate control mode is QVBR.
   */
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
   * Specify the number of B-frames between reference frames in this output. For the best video
   * quality: Leave blank. MediaConvert automatically determines the number of B-frames to use based
   * on the characteristics of your input video. To manually specify the number of B-frames between
   * reference frames: Enter an integer from 0 to 7.
   */
  numberBFramesBetweenReferenceFrames?: number;
  /**
   * Number of reference frames to use. The encoder may use more than requested if using B-frames
   * and/or interlaced encoding.
   */
  numberReferenceFrames?: number;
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
   * The Quality tuning level you choose represents a trade-off between the encoding speed of your
   * job and the output video quality. For the fastest encoding speed at the cost of video quality:
   * Choose Single pass. For a good balance between encoding speed and video quality: Leave blank or
   * keep the default value Single pass HQ. For the best video quality, at the cost of encoding
   * speed: Choose Multi pass HQ. MediaConvert performs an analysis pass on your input followed by
   * an encoding pass. Outputs that use this feature incur pro-tier pricing.
   */
  qualityTuningLevel?: QualityTuningLevelH264Settings;
  qvbrSettings?: H264QvbrSettings;
  /**
   * Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate
   * (CBR) or quality-defined variable bitrate (QVBR).
   */
  rateControlMode?: RateControlModeQvbr;
  /** Places a PPS header on each encoded picture, even if repeated. */
  repeatPps?: RepeatPps;
  /**
   * Specify whether to apply Saliency aware encoding to your output. Use to improve the perceptual
   * video quality of your output by allocating more encoding bits to the prominent or noticeable
   * parts of your content. To apply saliency aware encoding, when possible: We recommend that you
   * choose Preferred. The effects of Saliency aware encoding are best seen in lower bitrate
   * outputs. When you choose Preferred, note that Saliency aware encoding will only apply to
   * outputs that are 720p or higher in resolution. To not apply saliency aware encoding,
   * prioritizing encoding speed over perceptual video qualit
   */
  saliencyAwareEncoding?: SaliencyAwareEncoding;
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
   * This improves video quality and is enabled by default. If this output uses QVBR, choose
   * Transition detection for further video quality improvement. For more information about QVBR,
   * see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.
   */
  sceneChangeDetect?: SceneChangeDetectVariantLdgkdk;
  /**
   * Number of slices per picture. Must be less than or equal to the number of macroblock rows for
   * progressive pictures, and less than or equal to half the number of macroblock rows for
   * interlaced pictures.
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
   * per second as 50000000. Applies in the VBR, CBR, and QVBR rate control modes. When you specify
   * a value below Max bitrate, MediaConvert raises it to Max bitrate.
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
   * the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT
   * softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to
   * use planar interpolation. Increasin
   */
  softness?: number;
  /**
   * Only use this setting when you change the default value, Auto, for the setting
   * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and
   * all other adaptive quantization from your JSON job specification, MediaConvert automatically
   * applies the best types of quantization for your video content. When you set
   * H264AdaptiveQuantization to a value other than AUTO, the default value for
   * H264SpatialAdaptiveQuantization is Enabled. Keep this default value to adjust quantization
   * within each frame based on spatial variation of content complexity. When you enable this feat
   */
  spatialAdaptiveQuantization?: SpatialAdaptiveQuantizationH264Settings;
  /** Produces a bitstream compliant with SMPTE RP-2027. */
  syntax?: Syntax;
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
   * Only use this setting when you change the default value, AUTO, for the setting
   * H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and
   * all other adaptive quantization from your JSON job specification, MediaConvert automatically
   * applies the best types of quantization for your video content. When you set
   * H264AdaptiveQuantization to a value other than AUTO, the default value for
   * H264TemporalAdaptiveQuantization is Enabled. Keep this default value to adjust quantization
   * within each frame based on temporal variation of content complexity. When you enable this fe
   */
  temporalAdaptiveQuantization?: TemporalAdaptiveQuantization;
  /** Inserts timecode for each frame as 4 bytes of an unregistered SEI message. */
  unregisteredSeiTimecode?: UnregisteredSeiTimecode;
  /**
   * Specify how SPS and PPS NAL units are written in your output MP4 container, according to
   * ISO/IEC 14496-15. If the location of these parameters doesn't matter in your workflow: Keep the
   * default value, AVC1. MediaConvert writes SPS and PPS NAL units in the sample description
   * ('stsd') box (but not into samples directly). To write SPS and PPS NAL units directly into
   * samples (but not in the 'stsd' box): Choose AVC3. When you do, note that your output might not
   * play properly with some downstream systems or players.
   */
  writeMp4PackagingType?: WriteMp4PackagingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h264SettingsSchema: Schema<H264Settings> = s.object<H264Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationH264SettingsSchema)),
    bandwidthReductionFilter: s.optional(s.lazy(() => bandwidthReductionFilterSchema)),
    bitrate: s.optional(s.int()),
    codecLevel: s.optional(s.lazy(() => codecLevelSchema)),
    codecProfile: s.optional(s.lazy(() => codecProfileH264SettingsSchema)),
    dynamicSubGop: s.optional(s.lazy(() => dynamicSubGopSchema)),
    endOfStreamMarkers: s.optional(s.lazy(() => endOfStreamMarkersSchema)),
    entropyEncoding: s.optional(s.lazy(() => entropyEncodingSchema)),
    explicitWeightedPrediction: s.optional(s.lazy(() => explicitWeightedPredictionSchema)),
    fieldEncoding: s.optional(s.lazy(() => fieldEncodingSchema)),
    flickerAdaptiveQuantization: s.optional(s.lazy(() => flickerAdaptiveQuantizationSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlVariantBgklstSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    gopBReference: s.optional(s.lazy(() => gopBReferenceSchema)),
    gopClosedCadence: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    gopSizeUnits: s.optional(s.lazy(() => gopSizeUnitsSchema)),
    hrdBufferFinalFillPercentage: s.optional(s.int()),
    hrdBufferInitialFillPercentage: s.optional(s.int()),
    hrdBufferSize: s.optional(s.int()),
    interlaceMode: s.optional(s.lazy(() => interlaceModeSchema)),
    maxBitrate: s.optional(s.int()),
    minIInterval: s.optional(s.int()),
    numberBFramesBetweenReferenceFrames: s.optional(s.int()),
    numberReferenceFrames: s.optional(s.int()),
    parControl: s.optional(s.lazy(() => parControlSchema)),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelH264SettingsSchema)),
    qvbrSettings: s.optional(s.lazy(() => h264QvbrSettingsSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeQvbrSchema)),
    repeatPps: s.optional(s.lazy(() => repeatPpsSchema)),
    saliencyAwareEncoding: s.optional(s.lazy(() => saliencyAwareEncodingSchema)),
    scanTypeConversionMode: s.optional(s.lazy(() => scanTypeConversionModeSchema)),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectVariantLdgkdkSchema)),
    slices: s.optional(s.int()),
    slidingWindowMs: s.optional(s.int()),
    slidingWindowPeakBitrate: s.optional(s.int()),
    slowPal: s.optional(s.lazy(() => slowPalSchema)),
    softness: s.optional(s.int()),
    spatialAdaptiveQuantization: s.optional(s.lazy(() => spatialAdaptiveQuantizationH264SettingsSchema)),
    syntax: s.optional(s.lazy(() => syntaxSchema)),
    telecine: s.optional(s.lazy(() => telecineSoftSchema)),
    temporalAdaptiveQuantization: s.optional(s.lazy(() => temporalAdaptiveQuantizationSchema)),
    unregisteredSeiTimecode: s.optional(s.lazy(() => unregisteredSeiTimecodeSchema)),
    writeMp4PackagingType: s.optional(s.lazy(() => writeMp4PackagingTypeSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      bandwidthReductionFilter: "BandwidthReductionFilter",
      bitrate: "Bitrate",
      codecLevel: "CodecLevel",
      codecProfile: "CodecProfile",
      dynamicSubGop: "DynamicSubGop",
      endOfStreamMarkers: "EndOfStreamMarkers",
      entropyEncoding: "EntropyEncoding",
      explicitWeightedPrediction: "ExplicitWeightedPrediction",
      fieldEncoding: "FieldEncoding",
      flickerAdaptiveQuantization: "FlickerAdaptiveQuantization",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopBReference: "GopBReference",
      gopClosedCadence: "GopClosedCadence",
      gopSize: "GopSize",
      gopSizeUnits: "GopSizeUnits",
      hrdBufferFinalFillPercentage: "HrdBufferFinalFillPercentage",
      hrdBufferInitialFillPercentage: "HrdBufferInitialFillPercentage",
      hrdBufferSize: "HrdBufferSize",
      interlaceMode: "InterlaceMode",
      maxBitrate: "MaxBitrate",
      minIInterval: "MinIInterval",
      numberBFramesBetweenReferenceFrames: "NumberBFramesBetweenReferenceFrames",
      numberReferenceFrames: "NumberReferenceFrames",
      parControl: "ParControl",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      perFrameMetrics: "PerFrameMetrics",
      qualityTuningLevel: "QualityTuningLevel",
      qvbrSettings: "QvbrSettings",
      rateControlMode: "RateControlMode",
      repeatPps: "RepeatPps",
      saliencyAwareEncoding: "SaliencyAwareEncoding",
      scanTypeConversionMode: "ScanTypeConversionMode",
      sceneChangeDetect: "SceneChangeDetect",
      slices: "Slices",
      slidingWindowMs: "SlidingWindowMs",
      slidingWindowPeakBitrate: "SlidingWindowPeakBitrate",
      slowPal: "SlowPal",
      softness: "Softness",
      spatialAdaptiveQuantization: "SpatialAdaptiveQuantization",
      syntax: "Syntax",
      telecine: "Telecine",
      temporalAdaptiveQuantization: "TemporalAdaptiveQuantization",
      unregisteredSeiTimecode: "UnregisteredSeiTimecode",
      writeMp4PackagingType: "WriteMp4PackagingType",
    },
  },
  { additionalProperties: s.json() },
);
