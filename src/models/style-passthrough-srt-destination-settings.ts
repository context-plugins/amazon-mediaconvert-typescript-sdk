import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Style passthrough to ENABLED to use the available style, color, and position information from
 * your input captions. MediaConvert uses default settings for any missing style and position
 * information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore
 * the style and position information from your input captions and use simplified output captions.
 */
export const StylePassthroughSrtDestinationSettings = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StylePassthroughSrtDestinationSettings =
  | (typeof StylePassthroughSrtDestinationSettings)[keyof typeof StylePassthroughSrtDestinationSettings]
  | (string & {});

export const stylePassthroughSrtDestinationSettingsSchema: EnumSchema<StylePassthroughSrtDestinationSettings> =
  s.enumOf<StylePassthroughSrtDestinationSettings>(StylePassthroughSrtDestinationSettings);
