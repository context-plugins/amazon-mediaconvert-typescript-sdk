import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationH265SettingsSchema,
  type AdaptiveQuantizationH265Settings,
} from "./adaptive-quantization-h265-settings.js";
import {
  alternateTransferFunctionSeiSchema,
  type AlternateTransferFunctionSei,
} from "./alternate-transfer-function-sei.js";
import {
  bandwidthReductionFilterSchema,
  type BandwidthReductionFilter,
} from "./bandwidth-reduction-filter.js";
import { codecLevelH265SettingsSchema, type CodecLevelH265Settings } from "./codec-level-h265-settings.js";
import {
  codecProfileH265SettingsSchema,
  type CodecProfileH265Settings,
} from "./codec-profile-h265-settings.js";
import { deblockingSchema, type Deblocking } from "./deblocking.js";
import { dynamicSubGopSchema, type DynamicSubGop } from "./dynamic-sub-gop.js";
import { endOfStreamMarkersSchema, type EndOfStreamMarkers } from "./end-of-stream-markers.js";
import {
  flickerAdaptiveQuantizationH265SettingsSchema,
  type FlickerAdaptiveQuantizationH265Settings,
} from "./flicker-adaptive-quantization-h265-settings.js";
import { framerateControlSchema, type FramerateControl } from "./framerate-control.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { gopBReferenceSchema, type GopBReference } from "./gop-breference.js";
import { gopSizeUnitsSchema, type GopSizeUnits } from "./gop-size-units.js";
import { h265QvbrSettingsSchema, type H265QvbrSettings } from "./h265-qvbr-settings.js";
import { interlaceModeSchema, type InterlaceMode } from "./interlace-mode.js";
import { mvOverPictureBoundariesSchema, type MvOverPictureBoundaries } from "./mv-over-picture-boundaries.js";
import { mvTemporalPredictorSchema, type MvTemporalPredictor } from "./mv-temporal-predictor.js";
import { parControlVariantWwyoywSchema, type ParControlVariantWwyoyw } from "./par-control-variant-wwyoyw.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import {
  qualityTuningLevelSinglepasshqSchema,
  type QualityTuningLevelSinglepasshq,
} from "./quality-tuning-level-singlepasshq.js";
import { rateControlModeQvbrSchema, type RateControlModeQvbr } from "./rate-control-mode-qvbr.js";
import {
  sampleAdaptiveOffsetFilterModeSchema,
  type SampleAdaptiveOffsetFilterMode,
} from "./sample-adaptive-offset-filter-mode.js";
import { scanTypeConversionModeSchema, type ScanTypeConversionMode } from "./scan-type-conversion-mode.js";
import {
  sceneChangeDetectVariantLdgkdkSchema,
  type SceneChangeDetectVariantLdgkdk,
} from "./scene-change-detect-variant-ldgkdk.js";
import { slowPalSchema, type SlowPal } from "./slow-pal.js";
import {
  spatialAdaptiveQuantizationSchema,
  type SpatialAdaptiveQuantization,
} from "./spatial-adaptive-quantization.js";
import { telecineH265SettingsSchema, type TelecineH265Settings } from "./telecine-h265-settings.js";
import {
  temporalAdaptiveQuantizationVariantUrydpdSchema,
  type TemporalAdaptiveQuantizationVariantUrydpd,
} from "./temporal-adaptive-quantization-variant-urydpd.js";
import { temporalIdsSchema, type TemporalIds } from "./temporal-ids.js";
import { tilePaddingSchema, type TilePadding } from "./tile-padding.js";
import { tilesSchema, type Tiles } from "./tiles.js";
import { treeBlockSizeSchema, type TreeBlockSize } from "./tree-block-size.js";
import { unregisteredSeiTimecodeSchema, type UnregisteredSeiTimecode } from "./unregistered-sei-timecode.js";
import {
  writeMp4PackagingTypeH265SettingsSchema,
  type WriteMp4PackagingTypeH265Settings,
} from "./write-mp4-packaging-type-h265-settings.js";

export type H265Settings = {
  /**
   * When you set Adaptive Quantization to Auto, or leave blank, MediaConvert automatically applies
   * quantization to improve the video quality of your output. Set Adaptive Quantization to Low,
   * Medium, High, Higher, or Max to manually control the strength of the quantization filter. When
   * you do, you can specify a value for Spatial Adaptive Quantization, Temporal Adaptive
   * Quantization, and Flicker Adaptive Quantization, to further control the quantization filter.
   * Set Adaptive Quantization to Off to apply no quantization to your output.
   */
  adaptiveQuantization?: AdaptiveQuantizationH265Settings;
  /**
   * Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG)
   * Electro-Optical Transfer Function (EOTF).
   */
  alternateTransferFunctionSei?: AlternateTransferFunctionSei;
  bandwidthReductionFilter?: BandwidthReductionFilter;
  /**
   * Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth
   * outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.
   */
  bitrate?: number;
  /** H.265 Level. */
  codecLevel?: CodecLevelH265Settings;
  /**
   * Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as
   * [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are
   * only available with the HEVC 4:2:2 License.
   */
  codecProfile?: CodecProfileH265Settings;
  /**
   * Use Deblocking to improve the video quality of your output by smoothing the edges of macroblock
   * artifacts created during video compression. To reduce blocking artifacts at block boundaries,
   * and improve overall video quality: Keep the default value, Enabled. To not apply any
   * deblocking: Choose Disabled. Visible block edge artifacts might appear in the output,
   * especially at lower bitrates.
   */
  deblocking?: Deblocking;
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
  /**
   * Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual
   * flicker that can arise when the encoder saves bits by copying some macroblocks many times from
   * frame to frame, and then refreshes them at the I-frame. When you enable this setting, the
   * encoder updates these macroblocks slightly more often to smooth out the flicker. This setting
   * is disabled by default. Related setting: In addition to enabling this setting, you must also
   * set adaptiveQuantization to a value other than Off.
   */
  flickerAdaptiveQuantization?: FlickerAdaptiveQuantizationH265Settings;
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
   * your input video. To enable this automatic behavior, do this by keeping the default empty
   * value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.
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
   * If you are setting up the picture as a tile, you must set this to "disabled". In all other
   * configurations, you typically enter "enabled".
   */
  mvOverPictureBoundaries?: MvOverPictureBoundaries;
  /**
   * If you are setting up the picture as a tile, you must set this to "disabled". In other
   * configurations, you typically enter "enabled".
   */
  mvTemporalPredictor?: MvTemporalPredictor;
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
   * a different PAR, choose any value other than Follow source. When you choose SPECIFIED for this
   * setting, you must also specify values for the parNumerator and parDenominator settings.
   */
  parControl?: ParControlVariantWwyoyw;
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
  qualityTuningLevel?: QualityTuningLevelSinglepasshq;
  qvbrSettings?: H265QvbrSettings;
  /**
   * Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate
   * (CBR) or quality-defined variable bitrate (QVBR).
   */
  rateControlMode?: RateControlModeQvbr;
  /**
   * Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best
   * strength based on content
   */
  sampleAdaptiveOffsetFilterMode?: SampleAdaptiveOffsetFilterMode;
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
   * This field applies only if the Streams > Advanced > Framerate field is set to 29.970. This
   * field works with the Streams > Advanced > Preprocessors > Deinterlacer field and the Streams >
   * Advanced > Interlaced Mode field to identify the scan type for the output: Progressive,
   * Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. -
   * Soft: produces 23.976; the player converts this output to 29.97i.
   */
  telecine?: TelecineH265Settings;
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
  /**
   * Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported
   * depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a
   * second layer and non-reference b-frames can form a third layer. Decoders can optionally decode
   * only the lower temporal layers to generate a lower frame rate output. For example, given a
   * bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could
   * decode all the frames for full frame rate output or only the I and P frames (lowest temporal
   * layer) for a half frame rate output.
   */
  temporalIds?: TemporalIds;
  /**
   * Set this field to set up the picture as a tile. You must also set TileWidth. The tile height
   * must result in 22 or fewer rows in the frame. The tile width must result in 20 or fewer columns
   * in the frame. And finally, the product of the column count and row count must be 64 or less. If
   * the tile width and height are specified, MediaConvert will override the video codec slices
   * field with a value that MediaConvert calculates.
   */
  tileHeight?: number;
  /**
   * Set to "padded" to force MediaConvert to add padding to the frame, to obtain a frame that is a
   * whole multiple of the tile size. If you are setting up the picture as a tile, you must enter
   * "padded". In all other configurations, you typically enter "none".
   */
  tilePadding?: TilePadding;
  /** Set this field to set up the picture as a tile. See TileHeight for more information. */
  tileWidth?: number;
  /**
   * Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded
   * pictures.
   */
  tiles?: Tiles;
  /**
   * Select the tree block size used for encoding. If you enter "auto", the encoder will pick the
   * best size. If you are setting up the picture as a tile, you must set this to 32x32. In all
   * other configurations, you typically enter "auto".
   */
  treeBlockSize?: TreeBlockSize;
  /** Inserts timecode for each frame as 4 bytes of an unregistered SEI message. */
  unregisteredSeiTimecode?: UnregisteredSeiTimecode;
  /**
   * If the location of parameter set NAL units doesn't matter in your workflow, ignore this
   * setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an
   * MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output
   * compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15
   * 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample
   * headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output
   * video might not work properly with some down
   */
  writeMp4PackagingType?: WriteMp4PackagingTypeH265Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h265SettingsSchema: Schema<H265Settings> = s.object<H265Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationH265SettingsSchema)),
    alternateTransferFunctionSei: s.optional(s.lazy(() => alternateTransferFunctionSeiSchema)),
    bandwidthReductionFilter: s.optional(s.lazy(() => bandwidthReductionFilterSchema)),
    bitrate: s.optional(s.int()),
    codecLevel: s.optional(s.lazy(() => codecLevelH265SettingsSchema)),
    codecProfile: s.optional(s.lazy(() => codecProfileH265SettingsSchema)),
    deblocking: s.optional(s.lazy(() => deblockingSchema)),
    dynamicSubGop: s.optional(s.lazy(() => dynamicSubGopSchema)),
    endOfStreamMarkers: s.optional(s.lazy(() => endOfStreamMarkersSchema)),
    flickerAdaptiveQuantization: s.optional(s.lazy(() => flickerAdaptiveQuantizationH265SettingsSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlSchema)),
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
    mvOverPictureBoundaries: s.optional(s.lazy(() => mvOverPictureBoundariesSchema)),
    mvTemporalPredictor: s.optional(s.lazy(() => mvTemporalPredictorSchema)),
    numberBFramesBetweenReferenceFrames: s.optional(s.int()),
    numberReferenceFrames: s.optional(s.int()),
    parControl: s.optional(s.lazy(() => parControlVariantWwyoywSchema)),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelSinglepasshqSchema)),
    qvbrSettings: s.optional(s.lazy(() => h265QvbrSettingsSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeQvbrSchema)),
    sampleAdaptiveOffsetFilterMode: s.optional(s.lazy(() => sampleAdaptiveOffsetFilterModeSchema)),
    scanTypeConversionMode: s.optional(s.lazy(() => scanTypeConversionModeSchema)),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectVariantLdgkdkSchema)),
    slices: s.optional(s.int()),
    slidingWindowMs: s.optional(s.int()),
    slidingWindowPeakBitrate: s.optional(s.int()),
    slowPal: s.optional(s.lazy(() => slowPalSchema)),
    spatialAdaptiveQuantization: s.optional(s.lazy(() => spatialAdaptiveQuantizationSchema)),
    telecine: s.optional(s.lazy(() => telecineH265SettingsSchema)),
    temporalAdaptiveQuantization: s.optional(s.lazy(() => temporalAdaptiveQuantizationVariantUrydpdSchema)),
    temporalIds: s.optional(s.lazy(() => temporalIdsSchema)),
    tileHeight: s.optional(s.int()),
    tilePadding: s.optional(s.lazy(() => tilePaddingSchema)),
    tileWidth: s.optional(s.int()),
    tiles: s.optional(s.lazy(() => tilesSchema)),
    treeBlockSize: s.optional(s.lazy(() => treeBlockSizeSchema)),
    unregisteredSeiTimecode: s.optional(s.lazy(() => unregisteredSeiTimecodeSchema)),
    writeMp4PackagingType: s.optional(s.lazy(() => writeMp4PackagingTypeH265SettingsSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      alternateTransferFunctionSei: "AlternateTransferFunctionSei",
      bandwidthReductionFilter: "BandwidthReductionFilter",
      bitrate: "Bitrate",
      codecLevel: "CodecLevel",
      codecProfile: "CodecProfile",
      deblocking: "Deblocking",
      dynamicSubGop: "DynamicSubGop",
      endOfStreamMarkers: "EndOfStreamMarkers",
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
      mvOverPictureBoundaries: "MvOverPictureBoundaries",
      mvTemporalPredictor: "MvTemporalPredictor",
      numberBFramesBetweenReferenceFrames: "NumberBFramesBetweenReferenceFrames",
      numberReferenceFrames: "NumberReferenceFrames",
      parControl: "ParControl",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      perFrameMetrics: "PerFrameMetrics",
      qualityTuningLevel: "QualityTuningLevel",
      qvbrSettings: "QvbrSettings",
      rateControlMode: "RateControlMode",
      sampleAdaptiveOffsetFilterMode: "SampleAdaptiveOffsetFilterMode",
      scanTypeConversionMode: "ScanTypeConversionMode",
      sceneChangeDetect: "SceneChangeDetect",
      slices: "Slices",
      slidingWindowMs: "SlidingWindowMs",
      slidingWindowPeakBitrate: "SlidingWindowPeakBitrate",
      slowPal: "SlowPal",
      spatialAdaptiveQuantization: "SpatialAdaptiveQuantization",
      telecine: "Telecine",
      temporalAdaptiveQuantization: "TemporalAdaptiveQuantization",
      temporalIds: "TemporalIds",
      tileHeight: "TileHeight",
      tilePadding: "TilePadding",
      tileWidth: "TileWidth",
      tiles: "Tiles",
      treeBlockSize: "TreeBlockSize",
      unregisteredSeiTimecode: "UnregisteredSeiTimecode",
      writeMp4PackagingType: "WriteMp4PackagingType",
    },
  },
  { additionalProperties: s.json() },
);
