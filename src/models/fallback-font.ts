import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the font that you want the service to use for your burn in captions when your input
 * captions specify a font that MediaConvert doesn't support. When you set Fallback font to best
 * match, or leave blank, MediaConvert uses a supported font that most closely matches the font that
 * your input captions specify. When there are multiple unsupported fonts in your input captions,
 * MediaConvert matches each font with the supported font that matches best. When you explicitly
 * choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your
 * input.
 */
export const FallbackFont = {
  BestMatch: "BEST_MATCH",
  MonospacedSansserif: "MONOSPACED_SANSSERIF",
  MonospacedSerif: "MONOSPACED_SERIF",
  ProportionalSansserif: "PROPORTIONAL_SANSSERIF",
  ProportionalSerif: "PROPORTIONAL_SERIF",
} as const;
export type FallbackFont = (typeof FallbackFont)[keyof typeof FallbackFont] | (string & {});

export const fallbackFontSchema: EnumSchema<FallbackFont> = s.enumOf<FallbackFont>(FallbackFont);
