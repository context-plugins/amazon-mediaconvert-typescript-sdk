import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the quality of your variable bitrate (VBR) AAC audio. For a list of approximate VBR
 * bitrates, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/aac-support.html#aac_vbr
 */
export const VbrQuality = {
  Low: "LOW",
  MediumLow: "MEDIUM_LOW",
  MediumHigh: "MEDIUM_HIGH",
  High: "HIGH",
} as const;
export type VbrQuality = (typeof VbrQuality)[keyof typeof VbrQuality] | (string & {});

export const vbrQualitySchema: EnumSchema<VbrQuality> = s.enumOf<VbrQuality>(VbrQuality);
