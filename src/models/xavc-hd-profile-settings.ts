import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bitrateClassXavcHdProfileSettingsSchema,
  type BitrateClassXavcHdProfileSettings,
} from "./bitrate-class-xavc-hd-profile-settings.js";
import {
  flickerAdaptiveQuantizationVariantTrniyxSchema,
  type FlickerAdaptiveQuantizationVariantTrniyx,
} from "./flicker-adaptive-quantization-variant-trniyx.js";
import {
  gopBReferenceVariantApmjxvSchema,
  type GopBReferenceVariantApmjxv,
} from "./gop-breference-variant-apmjxv.js";
import { interlaceModeSchema, type InterlaceMode } from "./interlace-mode.js";
import {
  qualityTuningLevelSinglepasshqSchema,
  type QualityTuningLevelSinglepasshq,
} from "./quality-tuning-level-singlepasshq.js";
import {
  telecineXavcHdProfileSettingsSchema,
  type TelecineXavcHdProfileSettings,
} from "./telecine-xavc-hd-profile-settings.js";

export type XavcHdProfileSettings = {
  /**
   * Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the
   * same class have similar image quality over the operating points that are valid for that class.
   */
  bitrateClass?: BitrateClassXavcHdProfileSettings;
  /**
   * The best way to set up adaptive quantization is to keep the default value, Auto, for the
   * setting Adaptive quantization. When you do so, MediaConvert automatically applies the best
   * types of quantization for your video content. Include this setting in your JSON job
   * specification only when you choose to change the default value for Adaptive quantization.
   * Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual
   * flicker that can arise when the encoder saves bits by copying some macroblocks many times from
   * frame to frame, and then refreshes them at the I-frame. Whe
   */
  flickerAdaptiveQuantization?: FlickerAdaptiveQuantizationVariantTrniyx;
  /**
   * Specify whether the encoder uses B-frames as reference frames for other pictures in the same
   * GOP. Choose Allow to allow the encoder to use B-frames as reference frames. Choose Don't allow
   * to prevent the encoder from using B-frames as reference frames.
   */
  gopBReference?: GopBReferenceVariantApmjxv;
  /**
   * Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so
   * a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this
   * value to 0 will break output segmenting.
   */
  gopClosedCadence?: number;
  /**
   * Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output.
   * Specify this value in bits; for example, enter five megabits as 5000000. When you don't set
   * this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate
   * of this output point.
   */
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
   * Optional. Use Quality tuning level to choose how you want to trade off encoding speed for
   * output video quality. The default behavior is faster, lower quality, single-pass encoding.
   */
  qualityTuningLevel?: QualityTuningLevelSinglepasshq;
  /**
   * Number of slices per picture. Must be less than or equal to the number of macroblock rows for
   * progressive pictures, and less than or equal to half the number of macroblock rows for
   * interlaced pictures.
   */
  slices?: number;
  /**
   * Ignore this setting unless you set Frame rate (framerateNumerator divided by
   * framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard. Otherwise,
   * keep the default value None. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.
   */
  telecine?: TelecineXavcHdProfileSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavcHdProfileSettingsSchema: Schema<XavcHdProfileSettings> = s.object<XavcHdProfileSettings>(
  {
    bitrateClass: s.optional(s.lazy(() => bitrateClassXavcHdProfileSettingsSchema)),
    flickerAdaptiveQuantization: s.optional(s.lazy(() => flickerAdaptiveQuantizationVariantTrniyxSchema)),
    gopBReference: s.optional(s.lazy(() => gopBReferenceVariantApmjxvSchema)),
    gopClosedCadence: s.optional(s.int()),
    hrdBufferSize: s.optional(s.int()),
    interlaceMode: s.optional(s.lazy(() => interlaceModeSchema)),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelSinglepasshqSchema)),
    slices: s.optional(s.int()),
    telecine: s.optional(s.lazy(() => telecineXavcHdProfileSettingsSchema)),
    _keysMap: {
      bitrateClass: "BitrateClass",
      flickerAdaptiveQuantization: "FlickerAdaptiveQuantization",
      gopBReference: "GopBReference",
      gopClosedCadence: "GopClosedCadence",
      hrdBufferSize: "HrdBufferSize",
      interlaceMode: "InterlaceMode",
      qualityTuningLevel: "QualityTuningLevel",
      slices: "Slices",
      telecine: "Telecine",
    },
  },
  { additionalProperties: s.json() },
);
