import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to LOG, log each output's audio track loudness to a CSV file. */
export const LoudnessLogging = {
  Log: "LOG",
  DontLog: "DONT_LOG",
} as const;
export type LoudnessLogging = (typeof LoudnessLogging)[keyof typeof LoudnessLogging] | (string & {});

export const loudnessLoggingSchema: EnumSchema<LoudnessLogging> = s.enumOf<LoudnessLogging>(LoudnessLogging);
