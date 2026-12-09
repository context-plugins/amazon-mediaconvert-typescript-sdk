import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Activates a DC highpass filter for all input channels. */
export const DcFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DcFilter = (typeof DcFilter)[keyof typeof DcFilter] | (string & {});

export const dcFilterSchema: EnumSchema<DcFilter> = s.enumOf<DcFilter>(DcFilter);
