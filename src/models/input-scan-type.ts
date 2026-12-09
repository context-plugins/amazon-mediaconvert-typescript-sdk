import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you have a progressive segmented frame (PsF) input, use this setting to flag the input as
 * PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results
 * in better preservation of video quality when you do deinterlacing and frame rate conversion. If
 * you don't specify, the default value is Auto. Auto is the correct setting for all inputs that are
 * not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal
 * interlacing artifacts.
 */
export const InputScanType = {
  Auto: "AUTO",
  Psf: "PSF",
} as const;
export type InputScanType = (typeof InputScanType)[keyof typeof InputScanType] | (string & {});

export const inputScanTypeSchema: EnumSchema<InputScanType> = s.enumOf<InputScanType>(InputScanType);
