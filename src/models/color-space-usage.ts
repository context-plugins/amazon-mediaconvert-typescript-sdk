import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * There are two sources for color metadata, the input file and the job input settings Color space
 * and HDR master display information settings. The Color space usage setting determines which takes
 * precedence. Choose Force to use color metadata from the input job settings. If you don't specify
 * values for those settings, the service defaults to using metadata from your input. FALLBACK -
 * Choose Fallback to use color metadata from the source when it is present. If there's no color
 * metadata in your input file, the service defaults to using values you specify in the input
 * settings.
 */
export const ColorSpaceUsage = {
  Force: "FORCE",
  Fallback: "FALLBACK",
} as const;
export type ColorSpaceUsage = (typeof ColorSpaceUsage)[keyof typeof ColorSpaceUsage] | (string & {});

export const colorSpaceUsageSchema: EnumSchema<ColorSpaceUsage> = s.enumOf<ColorSpaceUsage>(ColorSpaceUsage);
