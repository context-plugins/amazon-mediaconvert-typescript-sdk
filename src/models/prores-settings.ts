import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chromaSamplingSchema, type ChromaSampling } from "./chroma-sampling.js";
import {
  codecProfileProresSettingsSchema,
  type CodecProfileProresSettings,
} from "./codec-profile-prores-settings.js";
import {
  framerateControlVariantBgklstSchema,
  type FramerateControlVariantBgklst,
} from "./framerate-control-variant-bgklst.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { interlaceModeSchema, type InterlaceMode } from "./interlace-mode.js";
import { parControlVariantWwyoywSchema, type ParControlVariantWwyoyw } from "./par-control-variant-wwyoyw.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import { scanTypeConversionModeSchema, type ScanTypeConversionMode } from "./scan-type-conversion-mode.js";
import { slowPalSchema, type SlowPal } from "./slow-pal.js";
import { telecineSchema, type Telecine } from "./telecine.js";

export type ProresSettings = {
  /**
   * This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs
   * that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling to allow outputs to also use 4:4:4
   * chroma sampling. You must specify a value for this setting when your output codec profile
   * supports 4:4:4 chroma sampling. Related Settings: For Apple ProRes outputs with 4:4:4 chroma
   * sampling: Choose Preserve 4:4:4 sampling. Use when your input has 4:4:4 chroma sampling and
   * your output codec Profile is Apple ProRes 4444 or 4444 XQ. Note that when you choose Preserve
   * 4:4:4 sampling, you cannot include any o
   */
  chromaSampling?: ChromaSampling;
  /** Use Profile to specify the type of Apple ProRes codec to use for this output. */
  codecProfile?: CodecProfileProresSettings;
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
   * Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps).
   * Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the
   * video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note
   * that enabling this setting will slightly reduce the duration of your video. Required settings:
   * You must also set Framerate to 25.
   */
  slowPal?: SlowPal;
  /**
   * When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your
   * output scan type is interlaced, you can optionally enable hard telecine to create a smoother
   * picture. When you keep the default value, None, MediaConvert does a standard frame rate
   * conversion to 29.97 without doing anything with the field polarity to create a smoother
   * picture.
   */
  telecine?: Telecine;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proresSettingsSchema: Schema<ProresSettings> = s.object<ProresSettings>(
  {
    chromaSampling: s.optional(s.lazy(() => chromaSamplingSchema)),
    codecProfile: s.optional(s.lazy(() => codecProfileProresSettingsSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlVariantBgklstSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    interlaceMode: s.optional(s.lazy(() => interlaceModeSchema)),
    parControl: s.optional(s.lazy(() => parControlVariantWwyoywSchema)),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    scanTypeConversionMode: s.optional(s.lazy(() => scanTypeConversionModeSchema)),
    slowPal: s.optional(s.lazy(() => slowPalSchema)),
    telecine: s.optional(s.lazy(() => telecineSchema)),
    _keysMap: {
      chromaSampling: "ChromaSampling",
      codecProfile: "CodecProfile",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      interlaceMode: "InterlaceMode",
      parControl: "ParControl",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      perFrameMetrics: "PerFrameMetrics",
      scanTypeConversionMode: "ScanTypeConversionMode",
      slowPal: "SlowPal",
      telecine: "Telecine",
    },
  },
  { additionalProperties: s.json() },
);
