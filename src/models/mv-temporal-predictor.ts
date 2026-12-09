import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you are setting up the picture as a tile, you must set this to "disabled". In other
 * configurations, you typically enter "enabled".
 */
export const MvTemporalPredictor = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type MvTemporalPredictor =
  | (typeof MvTemporalPredictor)[keyof typeof MvTemporalPredictor]
  | (string & {});

export const mvTemporalPredictorSchema: EnumSchema<MvTemporalPredictor> =
  s.enumOf<MvTemporalPredictor>(MvTemporalPredictor);
