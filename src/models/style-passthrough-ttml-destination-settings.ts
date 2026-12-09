import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT)
 * to the TTML output.
 */
export const StylePassthroughTtmlDestinationSettings = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StylePassthroughTtmlDestinationSettings =
  | (typeof StylePassthroughTtmlDestinationSettings)[keyof typeof StylePassthroughTtmlDestinationSettings]
  | (string & {});

export const stylePassthroughTtmlDestinationSettingsSchema: EnumSchema<StylePassthroughTtmlDestinationSettings> =
  s.enumOf<StylePassthroughTtmlDestinationSettings>(StylePassthroughTtmlDestinationSettings);
