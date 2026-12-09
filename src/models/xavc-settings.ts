import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationXavcSettingsSchema,
  type AdaptiveQuantizationXavcSettings,
} from "./adaptive-quantization-xavc-settings.js";
import {
  entropyEncodingXavcSettingsSchema,
  type EntropyEncodingXavcSettings,
} from "./entropy-encoding-xavc-settings.js";
import {
  framerateControlXavcSettingsSchema,
  type FramerateControlXavcSettings,
} from "./framerate-control-xavc-settings.js";
import {
  framerateConversionAlgorithmSchema,
  type FramerateConversionAlgorithm,
} from "./framerate-conversion-algorithm.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import { profileXavcSettingsSchema, type ProfileXavcSettings } from "./profile-xavc-settings.js";
import { slowPalXavcSettingsSchema, type SlowPalXavcSettings } from "./slow-pal-xavc-settings.js";
import {
  spatialAdaptiveQuantizationXavcSettingsSchema,
  type SpatialAdaptiveQuantizationXavcSettings,
} from "./spatial-adaptive-quantization-xavc-settings.js";
import {
  temporalAdaptiveQuantizationXavcSettingsSchema,
  type TemporalAdaptiveQuantizationXavcSettings,
} from "./temporal-adaptive-quantization-xavc-settings.js";
import {
  xavcHdIntraCbgProfileSettingsSchema,
  type XavcHdIntraCbgProfileSettings,
} from "./xavc-hd-intra-cbg-profile-settings.js";
import { xavcHdProfileSettingsSchema, type XavcHdProfileSettings } from "./xavc-hd-profile-settings.js";
import {
  xavc4KIntraCbgProfileSettingsSchema,
  type Xavc4KIntraCbgProfileSettings,
} from "./xavc4-kintra-cbg-profile-settings.js";
import {
  xavc4KIntraVbrProfileSettingsSchema,
  type Xavc4KIntraVbrProfileSettings,
} from "./xavc4-kintra-vbr-profile-settings.js";
import { xavc4KProfileSettingsSchema, type Xavc4KProfileSettings } from "./xavc4-kprofile-settings.js";

export type XavcSettings = {
  /**
   * Keep the default value, Auto, for this setting to have MediaConvert automatically apply the
   * best types of quantization for your video content. When you want to apply your quantization
   * settings manually, you must set Adaptive quantization to a value other than Auto. Use this
   * setting to specify the strength of any adaptive quantization filters that you enable. If you
   * don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive
   * quantization to Off. Related settings: The value that you choose here applies to the following
   * settings: Flicker adaptive quantization (flickerA
   */
  adaptiveQuantization?: AdaptiveQuantizationXavcSettings;
  /**
   * Optional. Choose a specific entropy encoding mode only when you want to override XAVC
   * recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file
   * format specifies given this output's operating point.
   */
  entropyEncoding?: EntropyEncodingXavcSettings;
  /**
   * If you are using the console, use the Frame rate setting to specify the frame rate for this
   * output. If you want to keep the same frame rate as the input video, choose Follow source. If
   * you want to do frame rate conversion, choose a frame rate from the dropdown list. The
   * framerates shown in the dropdown list are decimal approximations of fractions.
   */
  framerateControl?: FramerateControlXavcSettings;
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
   * as a decimal number for Frame rate. In this example, specify 23.976.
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
   * Specify the XAVC profile for this output. For more information, see the Sony documentation at
   * https://www.xavc-info.org/. Note that when you choose XAVC_HD_INTRA_CBG, MediaConvert supports
   * interlaced outputs only when they are top field first and your output frame rate is 25 or 29.97
   * fps.
   */
  profile?: ProfileXavcSettings;
  /**
   * Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps).
   * Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your
   * audio. Note that enabling this setting will slightly reduce the duration of your video. Related
   * settings: You must also set Frame rate to 25.
   */
  slowPal?: SlowPalXavcSettings;
  /**
   * Ignore this setting unless your downstream workflow requires that you specify it explicitly.
   * Otherwise, we recommend that you adjust the softness of your output by using a lower value for
   * the setting Sharpness or by enabling a noise reducer filter. The Softness setting specifies the
   * quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization.
   * Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264
   * specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values
   * from 17 to 128 result in increasi
   */
  softness?: number;
  /**
   * The best way to set up adaptive quantization is to keep the default value, Auto, for the
   * setting Adaptive quantization. When you do so, MediaConvert automatically applies the best
   * types of quantization for your video content. Include this setting in your JSON job
   * specification only when you choose to change the default value for Adaptive quantization. For
   * this setting, keep the default value, Enabled, to adjust quantization within each frame based
   * on spatial variation of content complexity. When you enable this feature, the encoder uses
   * fewer bits on areas that can sustain more distortion with
   */
  spatialAdaptiveQuantization?: SpatialAdaptiveQuantizationXavcSettings;
  /**
   * The best way to set up adaptive quantization is to keep the default value, Auto, for the
   * setting Adaptive quantization. When you do so, MediaConvert automatically applies the best
   * types of quantization for your video content. Include this setting in your JSON job
   * specification only when you choose to change the default value for Adaptive quantization. For
   * this setting, keep the default value, Enabled, to adjust quantization within each frame based
   * on temporal variation of content complexity. When you enable this feature, the encoder uses
   * fewer bits on areas of the frame that aren't moving and
   */
  temporalAdaptiveQuantization?: TemporalAdaptiveQuantizationXavcSettings;
  xavc4KIntraCbgProfileSettings?: Xavc4KIntraCbgProfileSettings;
  xavc4KIntraVbrProfileSettings?: Xavc4KIntraVbrProfileSettings;
  xavc4KProfileSettings?: Xavc4KProfileSettings;
  xavcHdIntraCbgProfileSettings?: XavcHdIntraCbgProfileSettings;
  xavcHdProfileSettings?: XavcHdProfileSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavcSettingsSchema: Schema<XavcSettings> = s.object<XavcSettings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationXavcSettingsSchema)),
    entropyEncoding: s.optional(s.lazy(() => entropyEncodingXavcSettingsSchema)),
    framerateControl: s.optional(s.lazy(() => framerateControlXavcSettingsSchema)),
    framerateConversionAlgorithm: s.optional(s.lazy(() => framerateConversionAlgorithmSchema)),
    framerateDenominator: s.optional(s.int()),
    framerateNumerator: s.optional(s.int()),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    profile: s.optional(s.lazy(() => profileXavcSettingsSchema)),
    slowPal: s.optional(s.lazy(() => slowPalXavcSettingsSchema)),
    softness: s.optional(s.int()),
    spatialAdaptiveQuantization: s.optional(s.lazy(() => spatialAdaptiveQuantizationXavcSettingsSchema)),
    temporalAdaptiveQuantization: s.optional(s.lazy(() => temporalAdaptiveQuantizationXavcSettingsSchema)),
    xavc4KIntraCbgProfileSettings: s.optional(s.lazy(() => xavc4KIntraCbgProfileSettingsSchema)),
    xavc4KIntraVbrProfileSettings: s.optional(s.lazy(() => xavc4KIntraVbrProfileSettingsSchema)),
    xavc4KProfileSettings: s.optional(s.lazy(() => xavc4KProfileSettingsSchema)),
    xavcHdIntraCbgProfileSettings: s.optional(s.lazy(() => xavcHdIntraCbgProfileSettingsSchema)),
    xavcHdProfileSettings: s.optional(s.lazy(() => xavcHdProfileSettingsSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      entropyEncoding: "EntropyEncoding",
      framerateControl: "FramerateControl",
      framerateConversionAlgorithm: "FramerateConversionAlgorithm",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      perFrameMetrics: "PerFrameMetrics",
      profile: "Profile",
      slowPal: "SlowPal",
      softness: "Softness",
      spatialAdaptiveQuantization: "SpatialAdaptiveQuantization",
      temporalAdaptiveQuantization: "TemporalAdaptiveQuantization",
      xavc4KIntraCbgProfileSettings: "Xavc4kIntraCbgProfileSettings",
      xavc4KIntraVbrProfileSettings: "Xavc4kIntraVbrProfileSettings",
      xavc4KProfileSettings: "Xavc4kProfileSettings",
      xavcHdIntraCbgProfileSettings: "XavcHdIntraCbgProfileSettings",
      xavcHdProfileSettings: "XavcHdProfileSettings",
    },
  },
  { additionalProperties: s.json() },
);
