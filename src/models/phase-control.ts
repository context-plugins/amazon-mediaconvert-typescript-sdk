import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding
 * mode.
 */
export const PhaseControl = {
  Shift90Degrees: "SHIFT_90_DEGREES",
  NoShift: "NO_SHIFT",
} as const;
export type PhaseControl = (typeof PhaseControl)[keyof typeof PhaseControl] | (string & {});

export const phaseControlSchema: EnumSchema<PhaseControl> = s.enumOf<PhaseControl>(PhaseControl);
