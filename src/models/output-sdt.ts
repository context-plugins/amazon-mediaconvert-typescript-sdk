import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT
 * information from input stream to output stream. "Follow input SDT if present" copies SDT
 * information from input stream to output stream if SDT information is present in the input,
 * otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will
 * enter the SDT information. "No SDT" means output stream will not contain SDT information.
 */
export const OutputSdt = {
  SdtFollow: "SDT_FOLLOW",
  SdtFollowIfPresent: "SDT_FOLLOW_IF_PRESENT",
  SdtManual: "SDT_MANUAL",
  SdtNone: "SDT_NONE",
} as const;
export type OutputSdt = (typeof OutputSdt)[keyof typeof OutputSdt] | (string & {});

export const outputSdtSchema: EnumSchema<OutputSdt> = s.enumOf<OutputSdt>(OutputSdt);
