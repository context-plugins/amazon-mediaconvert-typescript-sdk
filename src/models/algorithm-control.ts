import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio
 * will be measured but not adjusted.
 */
export const AlgorithmControl = {
  CorrectAudio: "CORRECT_AUDIO",
  MeasureOnly: "MEASURE_ONLY",
} as const;
export type AlgorithmControl = (typeof AlgorithmControl)[keyof typeof AlgorithmControl] | (string & {});

export const algorithmControlSchema: EnumSchema<AlgorithmControl> =
  s.enumOf<AlgorithmControl>(AlgorithmControl);
