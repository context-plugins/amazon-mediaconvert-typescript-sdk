import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG)
 * Electro-Optical Transfer Function (EOTF).
 */
export const AlternateTransferFunctionSei = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type AlternateTransferFunctionSei =
  | (typeof AlternateTransferFunctionSei)[keyof typeof AlternateTransferFunctionSei]
  | (string & {});

export const alternateTransferFunctionSeiSchema: EnumSchema<AlternateTransferFunctionSei> =
  s.enumOf<AlternateTransferFunctionSei>(AlternateTransferFunctionSei);
