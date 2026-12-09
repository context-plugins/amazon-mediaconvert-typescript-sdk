import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable Denoise to filter noise from the input. Default is disabled. Only applicable to MPEG2,
 * H.264, H.265, and uncompressed video inputs.
 */
export const DenoiseFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DenoiseFilter = (typeof DenoiseFilter)[keyof typeof DenoiseFilter] | (string & {});

export const denoiseFilterSchema: EnumSchema<DenoiseFilter> = s.enumOf<DenoiseFilter>(DenoiseFilter);
