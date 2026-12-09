import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  postTemporalSharpeningStrengthSchema,
  type PostTemporalSharpeningStrength,
} from "./post-temporal-sharpening-strength.js";
import { postTemporalSharpeningSchema, type PostTemporalSharpening } from "./post-temporal-sharpening.js";

export type NoiseReducerTemporalFilterSettings = {
  /**
   * Use Aggressive mode for content that has complex motion. Higher values produce stronger
   * temporal filtering. This filters highly complex scenes more aggressively and creates better VQ
   * for low bitrate outputs.
   */
  aggressiveMode?: number;
  /**
   * When you set Noise reducer to Temporal, the bandwidth and sharpness of your output is reduced.
   * You can optionally use Post temporal sharpening to apply sharpening to the edges of your
   * output. Note that Post temporal sharpening will also make the bandwidth reduction from the
   * Noise reducer smaller. The default behavior, Auto, allows the transcoder to determine whether
   * to apply sharpening, depending on your input type and quality. When you set Post temporal
   * sharpening to Enabled, specify how much sharpening is applied using Post temporal sharpening
   * strength. Set Post temporal sharpening to Disabl
   */
  postTemporalSharpening?: PostTemporalSharpening;
  /**
   * Use Post temporal sharpening strength to define the amount of sharpening the transcoder applies
   * to your output. Set Post temporal sharpening strength to Low, Medium, or High to indicate the
   * amount of sharpening.
   */
  postTemporalSharpeningStrength?: PostTemporalSharpeningStrength;
  /**
   * The speed of the filter (higher number is faster). Low setting reduces bit rate at the cost of
   * transcode time, high setting improves transcode time at the cost of bit rate.
   */
  speed?: number;
  /**
   * Specify the strength of the noise reducing filter on this output. Higher values produce
   * stronger filtering. We recommend the following value ranges, depending on the result that you
   * want: * 0-2 for complexity reduction with minimal sharpness loss * 2-8 for complexity reduction
   * with image preservation * 8-16 for a high level of complexity reduction
   */
  strength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noiseReducerTemporalFilterSettingsSchema: Schema<NoiseReducerTemporalFilterSettings> =
  s.object<NoiseReducerTemporalFilterSettings>(
    {
      aggressiveMode: s.optional(s.int()),
      postTemporalSharpening: s.optional(s.lazy(() => postTemporalSharpeningSchema)),
      postTemporalSharpeningStrength: s.optional(s.lazy(() => postTemporalSharpeningStrengthSchema)),
      speed: s.optional(s.int()),
      strength: s.optional(s.int()),
      _keysMap: {
        aggressiveMode: "AggressiveMode",
        postTemporalSharpening: "PostTemporalSharpening",
        postTemporalSharpeningStrength: "PostTemporalSharpeningStrength",
        speed: "Speed",
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
