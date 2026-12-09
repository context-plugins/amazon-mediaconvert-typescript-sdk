import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you use the setting Time delta to adjust the sync between your sidecar captions and your
 * video, use this setting to specify the units for the delta that you specify. When you don't
 * specify a value for Time delta units, MediaConvert uses seconds by default.
 */
export const TimeDeltaUnits = {
  Seconds: "SECONDS",
  Milliseconds: "MILLISECONDS",
} as const;
export type TimeDeltaUnits = (typeof TimeDeltaUnits)[keyof typeof TimeDeltaUnits] | (string & {});

export const timeDeltaUnitsSchema: EnumSchema<TimeDeltaUnits> = s.enumOf<TimeDeltaUnits>(TimeDeltaUnits);
