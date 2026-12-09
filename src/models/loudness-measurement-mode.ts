import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the loudness measurement mode for your audio content. For music or advertisements: We
 * recommend that you keep the default value, Program. For speech or other content: We recommend
 * that you choose Anchor. When you do, MediaConvert optimizes the loudness of your output for
 * clarify by applying speech gates.
 */
export const LoudnessMeasurementMode = {
  Program: "PROGRAM",
  Anchor: "ANCHOR",
} as const;
export type LoudnessMeasurementMode =
  | (typeof LoudnessMeasurementMode)[keyof typeof LoudnessMeasurementMode]
  | (string & {});

export const loudnessMeasurementModeSchema: EnumSchema<LoudnessMeasurementMode> =
  s.enumOf<LoudnessMeasurementMode>(LoudnessMeasurementMode);
