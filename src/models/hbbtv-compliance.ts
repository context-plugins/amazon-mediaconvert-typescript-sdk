import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Supports HbbTV specification as indicated */
export const HbbtvCompliance = {
  Hbbtv15: "HBBTV_1_5",
  None: "NONE",
} as const;
export type HbbtvCompliance = (typeof HbbtvCompliance)[keyof typeof HbbtvCompliance] | (string & {});

export const hbbtvComplianceSchema: EnumSchema<HbbtvCompliance> = s.enumOf<HbbtvCompliance>(HbbtvCompliance);
