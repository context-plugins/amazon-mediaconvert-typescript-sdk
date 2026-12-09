import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable or disable explicit weighted prediction for the H.264 encoder. Weighted prediction
 * improves compression efficiency for content with fading or brightness changes between frames.
 */
export const ExplicitWeightedPrediction = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type ExplicitWeightedPrediction =
  | (typeof ExplicitWeightedPrediction)[keyof typeof ExplicitWeightedPrediction]
  | (string & {});

export const explicitWeightedPredictionSchema: EnumSchema<ExplicitWeightedPrediction> =
  s.enumOf<ExplicitWeightedPrediction>(ExplicitWeightedPrediction);
