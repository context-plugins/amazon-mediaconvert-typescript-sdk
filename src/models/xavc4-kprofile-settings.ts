import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bitrateClassSchema, type BitrateClass } from "./bitrate-class.js";
import {
  codecProfileXavc4KProfileSettingsSchema,
  type CodecProfileXavc4KProfileSettings,
} from "./codec-profile-xavc4-kprofile-settings.js";
import {
  flickerAdaptiveQuantizationVariantTrniyxSchema,
  type FlickerAdaptiveQuantizationVariantTrniyx,
} from "./flicker-adaptive-quantization-variant-trniyx.js";
import {
  gopBReferenceVariantApmjxvSchema,
  type GopBReferenceVariantApmjxv,
} from "./gop-breference-variant-apmjxv.js";
import {
  qualityTuningLevelSinglepasshqSchema,
  type QualityTuningLevelSinglepasshq,
} from "./quality-tuning-level-singlepasshq.js";

export type Xavc4KProfileSettings = {
  /**
   * Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the
   * same class have similar image quality over the operating points that are valid for that class.
   */
  bitrateClass?: BitrateClass;
  /**
   * Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit,
   * 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.
   */
  codecProfile?: CodecProfileXavc4KProfileSettings;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavc4KProfileSettingsSchema: Schema<Xavc4KProfileSettings> = s.object<Xavc4KProfileSettings>(
  {
    bitrateClass: s.optional(s.lazy(() => bitrateClassSchema)),
    codecProfile: s.optional(s.lazy(() => codecProfileXavc4KProfileSettingsSchema)),
    flickerAdaptiveQuantization: s.optional(s.lazy(() => flickerAdaptiveQuantizationVariantTrniyxSchema)),
    gopBReference: s.optional(s.lazy(() => gopBReferenceVariantApmjxvSchema)),
    gopClosedCadence: s.optional(s.int()),
    hrdBufferSize: s.optional(s.int()),
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelSinglepasshqSchema)),
    slices: s.optional(s.int()),
    _keysMap: {
      bitrateClass: "BitrateClass",
      codecProfile: "CodecProfile",
      flickerAdaptiveQuantization: "FlickerAdaptiveQuantization",
      gopBReference: "GopBReference",
      gopClosedCadence: "GopClosedCadence",
      hrdBufferSize: "HrdBufferSize",
      qualityTuningLevel: "QualityTuningLevel",
      slices: "Slices",
    },
  },
  { additionalProperties: s.json() },
);
