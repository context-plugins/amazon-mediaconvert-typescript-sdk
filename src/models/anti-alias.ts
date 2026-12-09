import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The anti-alias filter is automatically applied to all outputs. The service no longer accepts the
 * value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the
 * setting.
 */
export const AntiAlias = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type AntiAlias = (typeof AntiAlias)[keyof typeof AntiAlias] | (string & {});

export const antiAliasSchema: EnumSchema<AntiAlias> = s.enumOf<AntiAlias>(AntiAlias);
