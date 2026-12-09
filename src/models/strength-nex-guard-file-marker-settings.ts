import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't
 * specify a value here, the Nagra NexGuard library uses its default value.
 */
export const StrengthNexGuardFileMarkerSettings = {
  Lightest: "LIGHTEST",
  Lighter: "LIGHTER",
  Default: "DEFAULT",
  Stronger: "STRONGER",
  Strongest: "STRONGEST",
} as const;
export type StrengthNexGuardFileMarkerSettings =
  | (typeof StrengthNexGuardFileMarkerSettings)[keyof typeof StrengthNexGuardFileMarkerSettings]
  | (string & {});

export const strengthNexGuardFileMarkerSettingsSchema: EnumSchema<StrengthNexGuardFileMarkerSettings> =
  s.enumOf<StrengthNexGuardFileMarkerSettings>(StrengthNexGuardFileMarkerSettings);
