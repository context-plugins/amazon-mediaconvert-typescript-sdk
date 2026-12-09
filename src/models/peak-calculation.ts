import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness. */
export const PeakCalculation = {
  TruePeak: "TRUE_PEAK",
  None: "NONE",
} as const;
export type PeakCalculation = (typeof PeakCalculation)[keyof typeof PeakCalculation] | (string & {});

export const peakCalculationSchema: EnumSchema<PeakCalculation> = s.enumOf<PeakCalculation>(PeakCalculation);
