import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To use the available style, color, and position information from your input captions: Set Style
 * passthrough to Enabled. Note that MediaConvert uses default settings for any missing style or
 * position information in your input captions To ignore the style and position information from
 * your input captions and use default settings: Leave blank or keep the default value, Disabled.
 * Default settings include white text with black outlining, bottom-center positioning, and
 * automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to
 * manually override any of the individua
 */
export const StylePassthrough = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StylePassthrough = (typeof StylePassthrough)[keyof typeof StylePassthrough] | (string & {});

export const stylePassthroughSchema: EnumSchema<StylePassthrough> =
  s.enumOf<StylePassthrough>(StylePassthrough);
