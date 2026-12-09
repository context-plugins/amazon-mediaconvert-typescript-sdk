import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A job's phase can be PROBING, TRANSCODING OR UPLOADING */
export const CurrentPhase = {
  Probing: "PROBING",
  Transcoding: "TRANSCODING",
  Uploading: "UPLOADING",
} as const;
export type CurrentPhase = (typeof CurrentPhase)[keyof typeof CurrentPhase] | (string & {});

export const currentPhaseSchema: EnumSchema<CurrentPhase> = s.enumOf<CurrentPhase>(CurrentPhase);
