import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best
 * strength based on content
 */
export const SampleAdaptiveOffsetFilterMode = {
  Default: "DEFAULT",
  Adaptive: "ADAPTIVE",
  Off: "OFF",
} as const;
export type SampleAdaptiveOffsetFilterMode =
  | (typeof SampleAdaptiveOffsetFilterMode)[keyof typeof SampleAdaptiveOffsetFilterMode]
  | (string & {});

export const sampleAdaptiveOffsetFilterModeSchema: EnumSchema<SampleAdaptiveOffsetFilterMode> =
  s.enumOf<SampleAdaptiveOffsetFilterMode>(SampleAdaptiveOffsetFilterMode);
