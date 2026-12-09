import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate
 * (CBR) or quality-defined variable bitrate (QVBR).
 */
export const RateControlModeQvbr = {
  Vbr: "VBR",
  Cbr: "CBR",
  Qvbr: "QVBR",
} as const;
export type RateControlModeQvbr =
  | (typeof RateControlModeQvbr)[keyof typeof RateControlModeQvbr]
  | (string & {});

export const rateControlModeQvbrSchema: EnumSchema<RateControlModeQvbr> =
  s.enumOf<RateControlModeQvbr>(RateControlModeQvbr);
