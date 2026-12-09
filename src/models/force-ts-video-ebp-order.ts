import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep the default value unless you know that your audio EBP markers are incorrectly appearing
 * before your video EBP markers. To correct this problem, set this value to Force.
 */
export const ForceTsVideoEbpOrder = {
  Force: "FORCE",
  Default: "DEFAULT",
} as const;
export type ForceTsVideoEbpOrder =
  | (typeof ForceTsVideoEbpOrder)[keyof typeof ForceTsVideoEbpOrder]
  | (string & {});

export const forceTsVideoEbpOrderSchema: EnumSchema<ForceTsVideoEbpOrder> =
  s.enumOf<ForceTsVideoEbpOrder>(ForceTsVideoEbpOrder);
