import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable Deblock to produce smoother motion in the output. Default is disabled. Only manually
 * controllable for MPEG2 and uncompressed video inputs.
 */
export const DeblockFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DeblockFilter = (typeof DeblockFilter)[keyof typeof DeblockFilter] | (string & {});

export const deblockFilterSchema: EnumSchema<DeblockFilter> = s.enumOf<DeblockFilter>(DeblockFilter);
