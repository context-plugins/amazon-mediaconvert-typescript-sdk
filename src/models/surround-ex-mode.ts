import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether your input audio has an additional center rear surround channel matrix encoded
 * into your left and right surround channels.
 */
export const SurroundExMode = {
  NotIndicated: "NOT_INDICATED",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type SurroundExMode = (typeof SurroundExMode)[keyof typeof SurroundExMode] | (string & {});

export const surroundExModeSchema: EnumSchema<SurroundExMode> = s.enumOf<SurroundExMode>(SurroundExMode);
