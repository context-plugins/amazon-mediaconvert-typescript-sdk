import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Intra DC precision to set quantization precision for intra-block DC coefficients. If you
 * choose the value auto, the service will automatically select the precision based on the per-frame
 * compression ratio.
 */
export const IntraDcPrecision = {
  Auto: "AUTO",
  IntraDcPrecision8: "INTRA_DC_PRECISION_8",
  IntraDcPrecision9: "INTRA_DC_PRECISION_9",
  IntraDcPrecision10: "INTRA_DC_PRECISION_10",
  IntraDcPrecision11: "INTRA_DC_PRECISION_11",
} as const;
export type IntraDcPrecision = (typeof IntraDcPrecision)[keyof typeof IntraDcPrecision] | (string & {});

export const intraDcPrecisionSchema: EnumSchema<IntraDcPrecision> =
  s.enumOf<IntraDcPrecision>(IntraDcPrecision);
