import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert writes style information in your output WebVTT captions. To use the
 * available style, color, and position information from your input captions: Choose Enabled.
 * MediaConvert uses default settings when style and position information is missing from your input
 * captions. To recreate the input captions exactly: Choose Strict. MediaConvert automatically
 * applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input
 * clipping. Your input captions format must be WebVTT. To ignore the style and position information
 * from your input captions and u
 */
export const StylePassthroughWebvttDestinationSettings = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Strict: "STRICT",
  Merge: "MERGE",
} as const;
export type StylePassthroughWebvttDestinationSettings =
  | (typeof StylePassthroughWebvttDestinationSettings)[keyof typeof StylePassthroughWebvttDestinationSettings]
  | (string & {});

export const stylePassthroughWebvttDestinationSettingsSchema: EnumSchema<StylePassthroughWebvttDestinationSettings> =
  s.enumOf<StylePassthroughWebvttDestinationSettings>(StylePassthroughWebvttDestinationSettings);
