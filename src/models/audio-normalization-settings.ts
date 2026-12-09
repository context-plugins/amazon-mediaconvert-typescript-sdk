import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { algorithmControlSchema, type AlgorithmControl } from "./algorithm-control.js";
import { algorithmSchema, type Algorithm } from "./algorithm.js";
import { loudnessLoggingSchema, type LoudnessLogging } from "./loudness-logging.js";
import { peakCalculationSchema, type PeakCalculation } from "./peak-calculation.js";

export type AudioNormalizationSettings = {
  /**
   * Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness.
   * A measurement of ungated average loudness for an entire piece of content, suitable for
   * measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio
   * channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant
   * with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified
   * peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement.
   * ITU-R BS.1770-4: Higher channel count. All
   */
  algorithm?: Algorithm;
  /**
   * When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio
   * will be measured but not adjusted.
   */
  algorithmControl?: AlgorithmControl;
  /**
   * Content measuring above this level will be corrected to the target level. Content measuring
   * below this level will not be corrected.
   */
  correctionGateLevel?: number;
  /** If set to LOG, log each output's audio track loudness to a CSV file. */
  loudnessLogging?: LoudnessLogging;
  /** If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness. */
  peakCalculation?: PeakCalculation;
  /**
   * When you use Audio normalization, optionally use this setting to specify a target loudness. If
   * you don't specify a value here, the encoder chooses a value for you, based on the algorithm
   * that you choose for Algorithm. If you choose algorithm 1770-1, the encoder will choose -24
   * LKFS; otherwise, the encoder will choose -23 LKFS.
   */
  targetLkfs?: number;
  /**
   * Specify the True-peak limiter threshold in decibels relative to full scale (dBFS). The peak
   * inter-audio sample loudness in your output will be limited to the value that you specify,
   * without affecting the overall target LKFS. Enter a value from 0 to -8. Leave blank to use the
   * default value 0.
   */
  truePeakLimiterThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioNormalizationSettingsSchema: Schema<AudioNormalizationSettings> =
  s.object<AudioNormalizationSettings>(
    {
      algorithm: s.optional(s.lazy(() => algorithmSchema)),
      algorithmControl: s.optional(s.lazy(() => algorithmControlSchema)),
      correctionGateLevel: s.optional(s.int()),
      loudnessLogging: s.optional(s.lazy(() => loudnessLoggingSchema)),
      peakCalculation: s.optional(s.lazy(() => peakCalculationSchema)),
      targetLkfs: s.optional(s.float64()),
      truePeakLimiterThreshold: s.optional(s.float64()),
      _keysMap: {
        algorithm: "Algorithm",
        algorithmControl: "AlgorithmControl",
        correctionGateLevel: "CorrectionGateLevel",
        loudnessLogging: "LoudnessLogging",
        peakCalculation: "PeakCalculation",
        targetLkfs: "TargetLkfs",
        truePeakLimiterThreshold: "TruePeakLimiterThreshold",
      },
    },
    { additionalProperties: s.json() },
  );
