import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set
 * to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to
 * that bitrate.
 */
export const RateMode = {
  Vbr: "VBR",
  Cbr: "CBR",
} as const;
export type RateMode = (typeof RateMode)[keyof typeof RateMode] | (string & {});

export const rateModeSchema: EnumSchema<RateMode> = s.enumOf<RateMode>(RateMode);
