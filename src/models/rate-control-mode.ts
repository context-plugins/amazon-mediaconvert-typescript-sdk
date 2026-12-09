import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the AAC rate control mode. For a constant bitrate: Choose CBR. Your AAC output bitrate
 * will be equal to the value that you choose for Bitrate. For a variable bitrate: Choose VBR. Your
 * AAC output bitrate will vary according to your audio content and the value that you choose for
 * Bitrate quality.
 */
export const RateControlMode = {
  Cbr: "CBR",
  Vbr: "VBR",
} as const;
export type RateControlMode = (typeof RateControlMode)[keyof typeof RateControlMode] | (string & {});

export const rateControlModeSchema: EnumSchema<RateControlMode> = s.enumOf<RateControlMode>(RateControlMode);
