import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded
 * into the left and right surround channels.
 */
export const SurroundExModeEac3Settings = {
  NotIndicated: "NOT_INDICATED",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type SurroundExModeEac3Settings =
  | (typeof SurroundExModeEac3Settings)[keyof typeof SurroundExModeEac3Settings]
  | (string & {});

export const surroundExModeEac3SettingsSchema: EnumSchema<SurroundExModeEac3Settings> =
  s.enumOf<SurroundExModeEac3Settings>(SurroundExModeEac3Settings);
