import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting for interlaced outputs, when your output frame rate is half of your input frame
 * rate. In this situation, choose Optimized interlacing to create a better quality interlaced
 * output. In this case, each progressive frame from the input corresponds to an interlaced field in
 * the output. Keep the default value, Basic interlacing, for all other output frame rates. With
 * basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the
 * frames. When you choose Optimized interlacing and you set your output frame rate to a value that
 * isn't suitable for optimi
 */
export const ScanTypeConversionMode = {
  Interlaced: "INTERLACED",
  InterlacedOptimize: "INTERLACED_OPTIMIZE",
} as const;
export type ScanTypeConversionMode =
  | (typeof ScanTypeConversionMode)[keyof typeof ScanTypeConversionMode]
  | (string & {});

export const scanTypeConversionModeSchema: EnumSchema<ScanTypeConversionMode> =
  s.enumOf<ScanTypeConversionMode>(ScanTypeConversionMode);
