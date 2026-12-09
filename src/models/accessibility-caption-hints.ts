import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Choose Include to have MediaConvert mark up your DASH manifest with elements for
 * embedded 608 captions. This markup isn't generally required, but some video players require it to
 * discover and play embedded 608 captions. Keep the default value, Exclude, to leave these elements
 * out. When you enable this setting, this is the markup that MediaConvert includes in your
 * manifest:
 */
export const AccessibilityCaptionHints = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type AccessibilityCaptionHints =
  | (typeof AccessibilityCaptionHints)[keyof typeof AccessibilityCaptionHints]
  | (string & {});

export const accessibilityCaptionHintsSchema: EnumSchema<AccessibilityCaptionHints> =
  s.enumOf<AccessibilityCaptionHints>(AccessibilityCaptionHints);
