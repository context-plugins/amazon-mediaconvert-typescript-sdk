import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hdr10Plus = {
  /**
   * Specify the HDR10+ mastering display normalized peak luminance, in nits. This is the normalized
   * actual peak luminance of the mastering display, as defined by ST 2094-40.
   */
  masteringMonitorNits?: number;
  /**
   * Specify the HDR10+ target display nominal peak luminance, in nits. This is the nominal maximum
   * luminance of the target display as defined by ST 2094-40.
   */
  targetMonitorNits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hdr10PlusSchema: Schema<Hdr10Plus> = s.object<Hdr10Plus>(
  {
    masteringMonitorNits: s.optional(s.int()),
    targetMonitorNits: s.optional(s.int()),
    _keysMap: {
      masteringMonitorNits: "MasteringMonitorNits",
      targetMonitorNits: "TargetMonitorNits",
    },
  },
  { additionalProperties: s.json() },
);
