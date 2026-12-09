import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.
 */
export const StreamInfResolution = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type StreamInfResolution =
  | (typeof StreamInfResolution)[keyof typeof StreamInfResolution]
  | (string & {});

export const streamInfResolutionSchema: EnumSchema<StreamInfResolution> =
  s.enumOf<StreamInfResolution>(StreamInfResolution);
