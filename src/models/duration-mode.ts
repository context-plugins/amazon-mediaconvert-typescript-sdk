import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To create an output that complies with the XAVC file format guidelines for interoperability, keep
 * the default value, Drop frames for compliance. To include all frames from your input in this
 * output, keep the default setting, Allow any duration. The number of frames that MediaConvert
 * excludes when you set this to Drop frames for compliance depends on the output frame rate and
 * duration.
 */
export const DurationMode = {
  AllowAnyDuration: "ALLOW_ANY_DURATION",
  DropFramesForCompliance: "DROP_FRAMES_FOR_COMPLIANCE",
} as const;
export type DurationMode = (typeof DurationMode)[keyof typeof DurationMode] | (string & {});

export const durationModeSchema: EnumSchema<DurationMode> = s.enumOf<DurationMode>(DurationMode);
