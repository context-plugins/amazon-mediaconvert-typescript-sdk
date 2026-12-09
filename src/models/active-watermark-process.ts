import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and
 * NW, you must provide a value for the setting SID. When you choose CBET, you must provide a value
 * for the setting CSID. When you choose NAES 2, NW, and CBET, you must provide values for both of
 * these settings.
 */
export const ActiveWatermarkProcess = {
  Naes2AndNw: "NAES2_AND_NW",
  Cbet: "CBET",
  Naes2AndNwAndCbet: "NAES2_AND_NW_AND_CBET",
} as const;
export type ActiveWatermarkProcess =
  | (typeof ActiveWatermarkProcess)[keyof typeof ActiveWatermarkProcess]
  | (string & {});

export const activeWatermarkProcessSchema: EnumSchema<ActiveWatermarkProcess> =
  s.enumOf<ActiveWatermarkProcess>(ActiveWatermarkProcess);
