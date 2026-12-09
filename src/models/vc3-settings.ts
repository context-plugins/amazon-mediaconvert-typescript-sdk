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
import { interlaceModeInterlacedSchema, type InterlaceModeInterlaced } from "./interlace-mode-interlaced.js";
import { scanTypeConversionModeSchema, type ScanTypeConversionMode } from "./scan-type-conversion-mode.js";
import { slowPalVariantDwkbonSchema, type SlowPalVariantDwkbon } from "./slow-pal-variant-dwkbon.js";
import { telecineSchema, type Telecine } from "./telecine.js";
import { vc3ClassSchema, type Vc3Class } from "./vc3-class.js";

export type Vc3Settings = {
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
   * Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert
   * will create a progressive output.
   */
  interlaceMode?: InterlaceModeInterlaced;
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
   * Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your
   * audio. Note that enabling this setting will slightly reduce the duration of your video. Related
   * settings: You must also set Framerate to 25.
   */
  slowPal?: SlowPalVariantDwkbon;
  /**
   * When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your
   * output scan type is interlaced, you can optionally enable hard telecine to create a smoother
   * picture. When you keep the default value, None, MediaConvert does a standard frame rate
   * conversion to 29.97 without doing anything with the field polarity to create a smoother
   * picture.
   */
  telecine?: Telecine;
  /**
   * Specify the VC3 class to choose the quality characteristics for this output. VC3 class,
   * together with the settings Framerate (framerateNumerator and framerateDenominator) and
   * Resolution (height and width), determine your output bitrate. For example, say that your video
   * resolution is 1920x1080 and your framerate is 29.97. Then Class 145 gives you an output with a
   * bitrate of approximately 145 Mbps and Class 220 gives you and output with a bitrate of
   * approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.
   */
  vc3Class?: Vc3Class;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vc3SettingsSchema: Schema<Vc3Settings> = s.object<Vc3Settings>(
  {
    framerateControl: s.optional(s.lazy(() => framerateControlVariantBgklstSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    interlaceMode: s.optional(s.lazy(() => interlaceModeInterlacedSchema)),
    scanTypeConversionMode: s.optional(s.lazy(() => scanTypeConversionModeSchema)),
    slowPal: s.optional(s.lazy(() => slowPalVariantDwkbonSchema)),
    telecine: s.optional(s.lazy(() => telecineSchema)),
    vc3Class: s.optional(s.lazy(() => vc3ClassSchema)),
    _keysMap: {
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      interlaceMode: "InterlaceMode",
      scanTypeConversionMode: "ScanTypeConversionMode",
      slowPal: "SlowPal",
      telecine: "Telecine",
      vc3Class: "Vc3Class",
    },
  },
  { additionalProperties: s.json() },
);
