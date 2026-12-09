import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set to ENABLED to force a rendition to be included. */
export const Required = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Required = (typeof Required)[keyof typeof Required] | (string & {});

export const requiredSchema: EnumSchema<Required> = s.enumOf<Required>(Required);
