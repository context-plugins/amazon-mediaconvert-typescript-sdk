import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE
 * coding mode.
 */
export const LfeFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type LfeFilter = (typeof LfeFilter)[keyof typeof LfeFilter] | (string & {});

export const lfeFilterSchema: EnumSchema<LfeFilter> = s.enumOf<LfeFilter>(LfeFilter);
