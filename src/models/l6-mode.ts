import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL
 * properies.
 */
export const L6Mode = {
  Passthrough: "PASSTHROUGH",
  Recalculate: "RECALCULATE",
  Specify: "SPECIFY",
} as const;
export type L6Mode = (typeof L6Mode)[keyof typeof L6Mode] | (string & {});

export const l6ModeSchema: EnumSchema<L6Mode> = s.enumOf<L6Mode>(L6Mode);
